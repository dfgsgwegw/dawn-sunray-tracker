import Papa from 'papaparse';

const GOOGLE_SHEET_ID = "1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s";
const GOOGLE_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv`;

export interface LeaderboardEntry {
  username: string;
  sunrays: number;
}

export async function fetchLeaderboardData(): Promise<LeaderboardEntry[]> {
  const response = await fetch(GOOGLE_SHEET_URL);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch Google Sheets: ${response.status} ${response.statusText}`);
  }
  
  const csvText = await response.text();
  
  const result = Papa.parse<{ "Discord Name": string; "Sun Rays": string }>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  const data: LeaderboardEntry[] = result.data
    .map((row) => ({
      username: row["Discord Name"]?.trim() || "",
      sunrays: parseInt(row["Sun Rays"], 10) || 0,
    }))
    .filter((holder) => holder.username && holder.sunrays > 0)
    .sort((a, b) => b.sunrays - a.sunrays);
  
  return data;
}
