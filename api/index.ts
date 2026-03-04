import express from "express";
import path from "path";
import fs from "fs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const jsonServer = require("json-server");

const app = express();
app.use(express.json());

// Path ke db.json harus absolut menggunakan process.cwd() agar terbaca di Vercel
const dbPath = path.join(process.cwd(), "db.json");

// Setup JSON Server
const router = jsonServer.router(dbPath);
const middlewares = jsonServer.defaults();

// Logika Login (Sama dengan server.ts)
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  const user = db.users.find(
    (u: any) => u.username === username && u.password === password,
  );

  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

// Proxy /api/customers
app.get("/api/customers", (req, res, next) => {
  req.url = "/api/users?role=customer";
  next();
});

// Gunakan JSON Server router
app.use("/api", middlewares, router);

// Export aplikasi sebagai modul untuk Vercel
export default app;
