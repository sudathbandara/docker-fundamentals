const express = require("express");
const cors = require("cors");
const pool = require("./db");
const app = express();

app.use(cors());
app.use(express.json());

// API routes
app.get("/api/message", async (req, res) => {
  res.json({ message: "Hello from Node + Postgres + Docker 🐘" });
});

app.get("/api/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM public.users ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB query failed" });
  }
});

app.listen(3000, () => console.log("✅ Backend running on port 3000"));
