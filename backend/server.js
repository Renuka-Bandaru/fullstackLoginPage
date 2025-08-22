import express from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// SQLite setup
const db = await open({
  filename: process.env.DB_FILE,
  driver: sqlite3.Database,
});

// Example usage of secret
const SECRET = process.env.JWT_SECRET;

app.use(cors());
app.use(express.json());

// Login route etc...

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

// Create table with one default user
await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT
    )
  `);

  // Insert a default user if not exists
await db.run(
    `INSERT OR IGNORE INTO users (email, password) VALUES (?, ?)`,
    ["test@example.com", "123456"]
  );
  
  // Login API
  app.post("/api/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await db.get(
      "SELECT * FROM users WHERE email = ? AND password = ?",
      [email, password]
    );
  
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }
  
    res.json({ message: "Login successful", user: { id: user.id, email: user.email } });
  });