import Papa from 'papaparse';

const GOOGLE_SHEET_ID = "1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s";
const MAIN_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv`;
const WEEKLY_SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv&sheet=all%20sunrays`; 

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
  const response = await fetch(WEEKLY_SHEET_URL);
  if (!response.ok) return [];
  const csvText = await response.text();
  
  const result = Papa.parse(csvText, {
    header: false, // We'll handle headers manually to find the "last date"
    skipEmptyLines: true,
  });

  if (result.data.length < 2) return [];

  const headers = result.data[0] as string[];
  const rows = result.data.slice(1) as string[][];

  // Find the last column that has data in it (last date)
  // We'll skip the first two columns which are usually "Discord Name" and "Total" or similar
  let lastDataColumnIndex = headers.length - 1;
  while (lastDataColumnIndex > 1) {
    const columnHasData = rows.some(row => row[lastDataColumnIndex]?.trim() !== "");
    if (columnHasData) break;
    lastDataColumnIndex--;
  }

  const lastDate = headers[lastDataColumnIndex] || "Latest Update";
  
  const winners: WeeklyWinner[] = rows
    .map((row) => ({
      username: row[0]?.trim() || "",
      sunrays: parseInt(row[lastDataColumnIndex], 10) || 0,
      eventName: lastDate,
      date: lastDate
    }))
    .filter((w) => w.username && w.sunrays > 0)
    .sort((a, b) => b.sunrays - a.sunrays);

  return winners;
}
