// Database connection setup for PostgreSQL
import { Pool } from "pg";

const pool = new Pool({
  user: process.env.PGUSER || "archisman_chattaraji",
  host: process.env.PGHOST || "172.20.3.196",
  database: process.env.PGDATABASE || "act_db",
  password: process.env.PGPASSWORD || "sdfpa$18372",
  port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
});

// Test connection
(async () => {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("✅ Database connected:", res.rows[0].now);
  } catch (err) {
    console.error("❌ DB connection error:", err);
  }
})();

export default pool;


