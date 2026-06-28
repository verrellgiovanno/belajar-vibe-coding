import { Elysia } from 'elysia';
import { sql } from 'drizzle-orm';
import { createDb } from './db';

const app = new Elysia();

app.get('/', () => ({
  message: 'Hello from Bun, ElysiaJS, and Drizzle',
  status: 'ok',
}));

app.get('/health', () => ({ ok: true }));

app.get('/db-test', async () => {
  const db = createDb();

  if (!db) {
    return {
      ok: false,
      message: 'DATABASE_URL is not configured yet.',
    };
  }

  try {
    const [result] = await db.execute(sql`SELECT 1 as value`);

    return {
      ok: true,
      message: 'Database connection is ready.',
      result,
    };
  } catch (error) {
    return {
      ok: false,
      message: 'Unable to connect to MySQL.',
      error: error instanceof Error ? error.message : String(error),
    };
  }
});

const port = Number(process.env.PORT ?? 3000);

app.listen(port);

console.log(`Server is running on http://localhost:${port}`);
