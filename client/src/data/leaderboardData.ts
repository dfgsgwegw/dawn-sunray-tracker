import csvData from "@assets/DAWN_Sun_Rays_Leaderboard - Leaderboard (1)_1760150789840.csv?raw";
import Papa from "papaparse";

export interface Holder {
  username: string;
  sunrays: number;
}

function parseLeaderboardData(): Holder[] {
  const result = Papa.parse<{ "Discord Name": string; "Sun Rays": string }>(csvData, {
    header: true,
    skipEmptyLines: true,
  });

  return result.data
    .map((row) => ({
      username: row["Discord Name"]?.trim() || "",
      sunrays: parseInt(row["Sun Rays"]) || 0,
    }))
    .filter((holder) => holder.username && holder.sunrays > 0)
    .sort((a, b) => b.sunrays - a.sunrays);
}

export const holders = parseLeaderboardData();
