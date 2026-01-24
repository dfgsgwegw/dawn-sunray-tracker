import type { Express } from "express";
import { fetchLeaderboardData, fetchWeeklyWinners } from "./leaderboard";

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

  app.get("/api/weekly-winners", async (req, res) => {
    try {
      const data = await fetchWeeklyWinners();
      res.json(data);
    } catch (error) {
      console.error('Error fetching weekly winners:', error);
      res.status(500).json({ error: 'Failed to fetch weekly winners' });
    }
  });
}
