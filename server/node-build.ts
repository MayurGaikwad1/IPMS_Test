import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "./index.js";
import express from "express";


const port = process.env.PORT || 3000;

// ESM-compatible __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, "../spa");

// Use async IIFE to await createServer
(async () => {
  const app = await createServer();

  // Serve static files
  app.use(express.static(distPath));

  // SPA fallback: serve index.html for all non-API, non-health GET requests
  app.get(/^\/(?!api\/|health).*/, (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });

  app.listen(port, () => {
    console.log(`🚀 Fusion Starter server running on port ${port}`);
    console.log(`📱 Frontend: http://localhost:${port}`);
    console.log(`🔧 API: http://localhost:${port}/api`);
  });
})();

process.on("SIGTERM", () => {
  console.log("🛑 Received SIGTERM, shutting down gracefully");
  process.exit(0);
});

process.on("SIGINT", () => {
  console.log("🛑 Received SIGINT, shutting down gracefully");
  process.exit(0);
});
