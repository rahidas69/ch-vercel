import { createClient } from "@libsql/client";

export default async function handler(req, res) {
  try {
    const client = createClient({
      url: process.env.TURSO_DATABASE_URL,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });

    const result = await client.execute(
      "SELECT url, title, visit_count FROM browsing_history ORDER BY last_visit_time DESC LIMIT 50",
    );

    res.status(200).json({ rows: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
