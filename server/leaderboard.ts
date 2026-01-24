import Papa from 'papaparse';

const GOOGLE_SHEET_ID = "1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s";
const MAIN_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv`;
// Assuming weekly winners are on a different tab, we'll try to fetch it if we had a gid.
// For now, we'll use the main sheet as a placeholder or search for other sheet IDs.
const WEEKLY_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv&gid=0`; 

export interface LeaderboardEntry {
  username: string;
  sunrays: number;
}

export interface WeeklyWinner {
  username: string;
  sunrays: number;
  eventName: string;
}

export async function fetchLeaderboardData(): Promise<LeaderboardEntry[]> {
  const response = await fetch(MAIN_SHEET_URL);
  if (!response.ok) throw new Error(`Failed to fetch main leaderboard: ${response.status}`);
  const csvText = await response.text();
  const result = Papa.parse<{ "Discord Name": string; "Sun Rays": string }>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  return result.data
    .map((row) => ({
      username: row["Discord Name"]?.trim() || "",
      sunrays: parseInt(row["Sun Rays"], 10) || 0,
    }))
    .filter((holder) => holder.username && holder.sunrays > 0)
    .sort((a, b) => b.sunrays - a.sunrays);
}

export async function fetchWeeklyWinners(): Promise<WeeklyWinner[]> {
  // Mocking weekly winners for now until we have the correct gid or separate sheet
  // In a real scenario, this would fetch from a specific "Weekly" tab
  const data = await fetchLeaderboardData();
  return data.slice(0, 10).map(entry => ({
    ...entry,
    eventName: "Weekly Sunray Sprint"
  }));
}
