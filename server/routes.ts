import type { Express } from "express";
import { fetchLeaderboardData } from "./leaderboard";

export function registerRoutes(app: Express): void {
  app.get("/api/leaderboard", async (req, res) => {
    try {
      const data = await fetchLeaderboardData();
      res.json(data);
    } catch (error) {
      console.error('Error fetching Google Sheets data:', error);
      res.status(500).json({ error: 'Failed to fetch leaderboard data' });
    }
  });
}
