import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo.js";
import ideasRouter from "./routes/ideas.js";
import stageHistoryRouter from "./routes/stage-history.js";
import commentsRouter from "./routes/comments.js";
import approvalHistoryRouter from "./routes/approval-history.js";



export async function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Ideas API
  app.use("/api/ideas", ideasRouter);
  // Use top-level await for team-dashboard route
  const teamDashboardModule = await import("./routes/team-dashboard.js");
  app.use("/api/ideas/team-dashboard", teamDashboardModule.default);
  app.use("/api/stage-history", stageHistoryRouter);
  app.use("/api/comments", commentsRouter);
  app.use("/api/approval-history", approvalHistoryRouter);

  return app;
}
