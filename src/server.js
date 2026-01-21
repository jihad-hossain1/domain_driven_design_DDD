import app from './app.js';

const PORT = process.env.SERVER_PORT || 3013;

app.listen(PORT, async () => {
  console.log(`[App]: Server listening on port ${PORT}`);
});
