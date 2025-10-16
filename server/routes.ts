import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

const GOOGLE_SHEET_ID = "1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s";
const GOOGLE_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv`;

interface LeaderboardEntry {
  username: string;
  sunrays: number;
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/leaderboard", async (req, res) => {
    try {
      const response = await fetch(GOOGLE_SHEET_URL);
      const csvText = await response.text();
      
      const lines = csvText.split('\n').filter(line => line.trim());
      const data: LeaderboardEntry[] = [];
      
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        const match = line.match(/^"([^"]+)","(\d+)"/);
        
        if (match) {
          const username = match[1].trim();
          const sunrays = parseInt(match[2]);
          
          if (username && sunrays > 0) {
            data.push({ username, sunrays });
          }
        }
      }
      
      data.sort((a, b) => b.sunrays - a.sunrays);
      
      res.json(data);
    } catch (error) {
      console.error('Error fetching Google Sheets data:', error);
      res.status(500).json({ error: 'Failed to fetch leaderboard data' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
