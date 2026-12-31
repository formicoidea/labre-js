# Labre pour Node.js

**Bêta 0.1.0-beta.2**. 81 opérations REST et 15 itérateurs paginés. Cette préversion cible le contrat OpenAPI joint à la publication GitHub. Les nouvelles routes nécessitent une API compatible. Le paquet se construit depuis les sources.

Node.js 20+ en ESM, avec déclarations TypeScript et sans dépendance d’exécution. Depuis le dépôt, lancez `npm ci` puis `npm pack`. Dans le projet consommateur, installez l’archive avec `npm install ./formicoidea-labre-client-0.1.0-beta.2.tgz`.

Définissez `LABRE_BASE_URL` avec l’origine HTTPS de confiance du connecteur, sans chemin ni `/v1`. En local, vous pouvez utiliser `http://127.0.0.1:5176`. Les clients refusent les redirections. Gardez `LABRE_TOKEN` côté serveur et fournissez le jeton personnel ou le jeton d’accès OAuth sans le préfixe `Bearer`.

```js
import { LabreClient } from '@formicoidea/labre-client';

const client = new LabreClient({
  baseUrl: process.env.LABRE_BASE_URL,
  token: process.env.LABRE_TOKEN,
  timeoutMs: 30000,
});
await client.listWorkspaces();
for await (const batch of client.iterListPages({ limit: 25 })) {
  console.log(batch.nextCursor ? 'Suite disponible' : 'Fin');
}
```

[Référence des méthodes](ROUTES.md). Exemple de lecture avec identifiant et filtre : `await client.queryBase('id', { limit: 10 })`. Le délai `timeoutMs` est en millisecondes par tentative.

Les méthodes renvoient le JSON du serveur. L’itérateur conserve les filtres et suit `nextCursor` jusqu’à la dernière réponse. Pour les routes avec un identifiant, passez-le en premier, puis les paramètres GET ou le corps JSON du POST. Utilisez les noms exacts du contrat REST. La recherche attend `q` et `workspace_id`, la bibliothèque accepte `workspaceId` et une liste `tag`.

Pour OAuth, fournissez éventuellement une fonction `refresh` sans argument, asynchrone en JavaScript et synchrone en Python. Après un premier 401, elle doit renvoyer un nouveau jeton d’accès. Le client rejoue alors la requête une seule fois. L’application gère le consentement et conserve le jeton de renouvellement.

Interceptez `LabreError` et consultez `status`, `code`, `reason` et `row`. Un délai dépassé donne `status` égal à 0 et le code `timeout`. Après un 429, attendez le délai indiqué par `Retry-After` (`retryAfter` en JavaScript, `retry_after` en Python) avant de réessayer. Les clients ne relancent automatiquement aucune requête sur un 429 ou une erreur réseau. Vérifiez le résultat d’une écriture interrompue avant de la répéter.

Le dernier quota reçu est accessible via `client.rateLimit` ou `client.rate_limit`. Les champs `limit`, `remaining` et `reset` reprennent les en-têtes bruts, lorsqu’ils sont présents.

## Développement

`npm test` compile et lance les tests sur une boucle locale. Avec les deux variables définies, `npm run smoke` vérifie uniquement la lecture de `GET /v1/workspaces` sans afficher les données.
