import { LabreClient } from '../dist/index.js';
const client = new LabreClient({
  baseUrl: process.env.LABRE_BASE_URL,
  token: process.env.LABRE_TOKEN,
});
await client.listWorkspaces();
console.log('GET /v1/workspaces OK');
