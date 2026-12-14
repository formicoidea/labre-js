import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import test from 'node:test';
import { LabreClient, LabreError } from '../dist/index.js';

async function setup(t, replies, options = {}) {
  const calls = [];
  const server = createServer(async (req, res) => {
    let body = '';
    for await (const chunk of req) body += chunk;
    calls.push([req.method, req.url, req.headers.authorization, body]);
    const reply = replies.shift();
    if (!reply) return;
    const [status, data, headers] = reply;
    res.writeHead(status, headers);
    res.end(JSON.stringify(data));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  const baseUrl = 'http://127.0.0.1:' + server.address().port;
  return {
    client: new LabreClient({ baseUrl, token: 'first', ...options }),
    calls,
  };
}

test('repeated keys and booleans', async t => {
  const { client, calls } = await setup(t, [
    [200, {}],
    [200, {}],
  ]);
  await client.listLibrary({ tag: ['a', 'b'] });
  await client.search({ q: 'a b', title_only: false });
  assert.equal(calls[0][1], '/v1/library?tag=a&tag=b');
  assert.equal(calls[1][1], '/v1/search?q=a+b&title_only=false');
});

test('nested identifiers are separate segments and source cursors stay opaque', async t => {
  const { client, calls } = await setup(t, [
    [200, {}],
    [200, {}],
    [200, { nextCursor: 'next ?+/=' }],
    [200, {}],
  ]);
  await client.getWorkspaceUser('a/b', 'u?1');
  await client.readBlock('page', 'b/#');
  assert.equal(calls[0][1], '/v1/workspaces/a%2Fb/users/u%3F1');
  assert.equal(calls[1][1], '/v1/pages/page/blocks/b%2F%23');
  await assert.rejects(client.readBlock('page', '..'), TypeError);
  for await (const batch of client.iterQuerySource('s', {
    baseId: 'b',
    limit: 1,
  }))
    assert.ok(batch);
  assert.equal(calls[3][1], '/v1/sources/s/query');
  assert.deepEqual(JSON.parse(calls[3][3]), {
    baseId: 'b',
    limit: 1,
    cursor: 'next ?+/=',
  });
});

test('pagination sends the opaque cursor in JSON and escapes ids', async t => {
  const { client, calls } = await setup(t, [
    [200, { nextCursor: 'a/+' }],
    [200, {}],
  ]);
  const params = { limit: 1 };
  for await (const page of client.iterQueryBase('a/b', params)) assert.ok(page);
  assert.deepEqual(calls[1], [
    'POST',
    '/v1/bases/a%2Fb/query',
    'Bearer first',
    '{"limit":1,"cursor":"a/+"}',
  ]);
  assert.deepEqual(params, { limit: 1 });
});

test('renew only once, preserve structured errors and Retry-After', async t => {
  const { client, calls } = await setup(
    t,
    [
      [401, {}],
      [401, {}],
      [
        429,
        { error: 'rate_limited', message: 'Wait', reason: 'busy', row: 2 },
        { 'Retry-After': '60' },
      ],
    ],
    { refresh: async () => 'second' }
  );
  await assert.rejects(client.restorePage('x'), { status: 401 });
  assert.deepEqual(calls[1], [
    'POST',
    '/v1/pages/x/restore',
    'Bearer second',
    '{}',
  ]);
  await assert.rejects(client.search(), {
    status: 429,
    code: 'rate_limited',
    message: 'Wait',
    reason: 'busy',
    row: 2,
    retryAfter: '60',
  });
  assert.equal(calls.length, 3);
});

test('reject unsafe origins, traversal and redirects', async t => {
  for (const baseUrl of [
    'http://example.org',
    'https://user@example.org',
    'https://example.org/v1',
  ])
    assert.throws(() => new LabreClient({ baseUrl, token: 'first' }));
  const { client, calls } = await setup(t, [
    [307, {}, { Location: '/outside' }],
    [200, {}],
  ]);
  await assert.rejects(client.readPage('..'), TypeError);
  await assert.rejects(client.search(), { status: 307 });
  assert.equal(calls.length, 1);
});

test('timeout', async t => {
  const { client } = await setup(t, [], { timeoutMs: 50 });
  await assert.rejects(
    client.search(),
    e => e instanceof LabreError && e.code === 'timeout'
  );
});
