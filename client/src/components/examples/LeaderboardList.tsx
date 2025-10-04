import LeaderboardList from "../LeaderboardList";

export default function LeaderboardListExample() {
  const mockHolders = [
    { username: "Spiritual9", sunrays: 24, tier: "Luminary" },
    { username: "droga2716", sunrays: 22, tier: "Luminary" },
    { username: "teja0974", sunrays: 18, tier: "Architect" },
    { username: "topg_1818", sunrays: 17, tier: "Architect" },
    { username: "mango_00_00_", sunrays: 17, tier: "Architect" },
    { username: "JohanRT", sunrays: 16, tier: "Architect" },
    { username: "Floooooht", sunrays: 15, tier: "Architect" },
    { username: "saubhagya", sunrays: 12, tier: "Beacon" },
  ];

  return <LeaderboardList holders={mockHolders} />;
}
