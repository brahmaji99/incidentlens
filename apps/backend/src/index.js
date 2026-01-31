import { createServer } from './server.js';

const port = Number(process.env.API_PORT || 8080);
const app = createServer();

app.listen(port, () => {
  console.log(`IncidentLens API (mock) listening on :${port}`);
});