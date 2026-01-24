import Papa from 'papaparse';

const GOOGLE_SHEET_ID = "1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s";
const MAIN_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv`;
// Common GIDs: 0 is first, often subsequent tabs have large random numbers.
// We'll stick to a configurable approach or search for headers.
const WEEKLY_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv&gid=1154674716`; 

export interface LeaderboardEntry {
  username: string;
  sunrays: number;
}

export interface WeeklyWinner {
  username: string;
  sunrays: number;
  eventName: string;
}

async function parseCSV<T>(url: string, mapping: (row: any) => T): Promise<T[]> {
  const response = await fetch(url);
  if (!response.ok) return [];
  const csvText = await response.text();
  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
  });
  return result.data.map(mapping).filter((item: any) => item.username);
}

export async function fetchLeaderboardData(): Promise<LeaderboardEntry[]> {
  return (await parseCSV(MAIN_SHEET_URL, (row) => ({
    username: row["Discord Name"]?.trim() || "",
    sunrays: parseInt(row["Sun Rays"], 10) || 0,
  })))
  .filter(h => h.sunrays > 0)
  .sort((a, b) => b.sunrays - a.sunrays);
}

export async function fetchWeeklyWinners(): Promise<WeeklyWinner[]> {
  // Attempt to fetch from the weekly gid, fallback to main if it fails or returns empty
  const weeklyData = await parseCSV(WEEKLY_SHEET_URL, (row) => ({
    username: row["Discord Name"]?.trim() || row["Username"]?.trim() || "",
    sunrays: parseInt(row["Sun Rays"], 10) || parseInt(row["Rays"], 10) || 0,
    eventName: row["Event Name"]?.trim() || row["Event"]?.trim() || "Weekly Sunray Sprint",
  }));

  if (weeklyData.length > 0) return weeklyData;

  // Fallback: If no weekly tab found, take top 10 from main as a "Fresh" list representation
  const mainData = await fetchLeaderboardData();
  return mainData.slice(0, 10).map(entry => ({
    ...entry,
    eventName: "Current Active Event"
  }));
}
