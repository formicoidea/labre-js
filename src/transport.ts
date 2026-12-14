export type Params = Record<string, unknown>;
export interface Options {
  baseUrl: string;
  token: string;
  timeoutMs?: number;
  refresh?: () => Promise<string>;
}

export class LabreError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly reason?: string,
    readonly row?: number,
    readonly retryAfter?: string
  ) {
    super(message);
    this.name = 'LabreError';
  }
}

function bearer(value: string) {
  if (typeof value !== 'string' || !/^[!-~]+$/.test(value))
    throw TypeError('Invalid token');
  return value;
}

export class Transport {
  rateLimit: Partial<Record<'limit' | 'remaining' | 'reset', string | null>> =
    {};
  readonly #origin: string;
  readonly #timeout: number;
  readonly #refresh?: Options['refresh'];
  #token: string;
  #pending?: Promise<string>;
  constructor({ baseUrl, token, timeoutMs = 30000, refresh }: Options) {
    const url = new URL(baseUrl);
    if (
      url.pathname !== '/' ||
      url.username ||
      url.password ||
      /[?#\\]/.test(baseUrl) ||
      !(
        url.protocol === 'https:' ||
        (url.protocol === 'http:' &&
          ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))
      )
    )
      throw TypeError('Expected HTTPS origin or local HTTP');
    if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 2147483647)
      throw RangeError('Invalid timeout');
    this.#origin = url.origin;
    this.#token = bearer(token);
    this.#timeout = timeoutMs;
    this.#refresh = refresh;
  }

  protected async request(
    method: string,
    path: string,
    ids: readonly string[],
    params: Params
  ): Promise<Params> {
    let index = 0;
    const url = new URL(
      path.replace(/:\w+/g, () => {
        const id = ids[index++];
        if (typeof id !== 'string' || !id || id === '.' || id === '..')
          throw TypeError('Invalid id');
        return encodeURIComponent(id);
      }),
      this.#origin
    );
    if (url.origin !== this.#origin || !url.pathname.startsWith('/v1/'))
      throw TypeError('Invalid route');
    const body = method === 'POST' ? JSON.stringify(params) : undefined;
    if (method === 'GET')
      for (const [key, value] of Object.entries(params)) {
        for (const item of Array.isArray(value) ? value : [value])
          if (item != null) url.searchParams.append(key, String(item));
      }
    for (let attempt = 0; ; attempt++) {
      const token = this.#token;
      const signal = AbortSignal.timeout(this.#timeout);
      let response: Response, raw: string;
      try {
        response = await fetch(url, {
          method,
          signal,
          redirect: 'manual',
          credentials: 'omit',
          headers: {
            Authorization: 'Bearer ' + token,
            ...(body ? { 'Content-Type': 'application/json' } : {}),
          },
          body,
        });
        raw = await response.text();
      } catch {
        const code = signal.aborted ? 'timeout' : 'network_error';
        throw new LabreError(0, code, code);
      }
      this.rateLimit = {
        limit: response.headers.get('x-ratelimit-limit'),
        remaining: response.headers.get('x-ratelimit-remaining'),
        reset: response.headers.get('x-ratelimit-reset'),
      };
      if (response.status === 401 && !attempt && this.#refresh) {
        if (token === this.#token) {
          this.#pending ??= this.#refresh()
            .then(bearer)
            .finally(() => {
              this.#pending = undefined;
            });
          this.#token = await this.#pending;
        }
        continue;
      }
      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        data = null;
      }
      if (!response.ok)
        throw new LabreError(
          response.status,
          data?.error ?? 'http_error',
          data?.message ?? 'HTTP ' + response.status,
          data?.reason,
          data?.row,
          response.headers.get('Retry-After') ?? undefined
        );
      if (!data || typeof data !== 'object' || Array.isArray(data))
        throw new LabreError(
          response.status,
          'invalid_response',
          'Expected a JSON object'
        );
      return data;
    }
  }

  protected async *paginate(
    method: string,
    path: string,
    ids: readonly string[],
    params: Params
  ): AsyncGenerator<Params> {
    const seen = new Set([params.cursor]);
    while (true) {
      const page = await this.request(method, path, ids, params);
      const cursor = page.nextCursor;
      yield page;
      if (cursor == null) return;
      if (typeof cursor !== 'string' || !cursor || seen.has(cursor))
        throw new LabreError(
          200,
          'invalid_cursor',
          'Invalid or repeated cursor'
        );
      seen.add(cursor);
      params = { ...params, cursor };
    }
  }
}
