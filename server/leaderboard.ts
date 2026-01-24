import Papa from 'papaparse';

const GOOGLE_SHEET_ID = "1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s";
const MAIN_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv`;
const WEEKLY_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv&gid=0`; 

export interface LeaderboardEntry {
  username: string;
  sunrays: number;
}

export interface WeeklyWinner {
  username: string;
  sunrays: number;
  eventName: string;
  date?: string;
}

async function parseCSV(url: string): Promise<any[]> {
  const response = await fetch(url);
  if (!response.ok) return [];
  const csvText = await response.text();
  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
  });
  return result.data;
}

export async function fetchLeaderboardData(): Promise<LeaderboardEntry[]> {
  const data = await parseCSV(MAIN_SHEET_URL);
  return data
    .map((row) => ({
      username: (row["Discord Name"] || row["username"])?.trim() || "",
      sunrays: parseInt(row["Sun Rays"] || row["sunrays"], 10) || 0,
    }))
    .filter((h) => h.username && h.sunrays > 0)
    .sort((a, b) => b.sunrays - a.sunrays);
}

export async function fetchWeeklyWinners(): Promise<WeeklyWinner[]> {
  const data = await parseCSV(WEEKLY_SHEET_URL);
  
  if (data.length === 0) return [];

  // Group by date to find the last date
  const lastDate = data[data.length - 1]?.["Date"] || "";
  
  const winners: WeeklyWinner[] = data
    .filter(row => row["Date"] === lastDate)
    .map((row) => ({
      username: (row["Discord Name"] || row["username"])?.trim() || "",
      sunrays: parseInt(row["Sun Rays"] || row["sunrays"], 10) || 0,
      eventName: row["Notes"]?.trim() || row["Type"]?.trim() || "Weekly Event",
      date: lastDate
    }))
    .filter((w) => w.username && w.sunrays > 0)
    .sort((a, b) => b.sunrays - a.sunrays);

  return winners;
}
