import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const jsonServer = require("json-server");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // JSON Server setup
  const router = jsonServer.router("db.json");
  const middlewares = jsonServer.defaults();

  // Custom Login Logic
  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    const db = JSON.parse(fs.readFileSync("db.json", "utf-8"));
    const user = db.users.find(
      (u: any) => u.username === username && u.password === password,
    );

    if (user) {
      const { password, ...userWithoutPassword } = user;
      res.json({ success: true, user: userWithoutPassword });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });

  // Proxy /api/customers to /api/users?role=customer
  app.get("/api/customers", (req, res, next) => {
    req.url = "/api/users?role=customer";
    next();
  });

  // Mount JSON Server router on /api
  app.use("/api", middlewares, router);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
