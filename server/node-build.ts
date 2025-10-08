import path from "path";
import { createServer } from "./index";
import * as express from "express";

const app = createServer();
const port = process.env.PORT || 3000;

// Resolve SPA path safely
const __dirname = import.meta.dirname;
const distPath = path.resolve(__dirname, "../spa");

// Serve static files first
app.use(express.static(distPath));

// SPA fallback for React Router (non-API routes)
app.use((req, res, next) => {
  // Skip API routes and health checks
  if (req.path.startsWith("/api/") || req.path.startsWith("/health")) {
    return next();
  }

  // Serve index.html for React Router
  res.sendFile(path.resolve(distPath, "index.html"), (err) => {
    if (err) {
      next(err);
    }
  });
});

// Start the server
app.listen(port, () => {
  console.log(`🚀 Fusion Starter server running on port ${port}`);
  console.log(`📱 Frontend: http://localhost:${port}`);
  console.log(`🔧 API: http://localhost:${port}/api`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("🛑 Received SIGTERM, shutting down gracefully");
  process.exit(0);
});

process.on("SIGINT", () => {
  console.log("🛑 Received SIGINT, shutting down gracefully");
  process.exit(0);
});
