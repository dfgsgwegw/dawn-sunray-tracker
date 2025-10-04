import StatsCards from "../StatsCards";

export default function StatsCardsExample() {
  const mockStats = {
    luminary: 3,
    architect: 2,
    beacon: 5,
    trailblazer: 8,
    newcomer: 120
  };
  
  return <StatsCards stats={mockStats} />;
}
