import TierCard from "../TierCard";

export default function TierCardExample() {
  const mockHolders = [
    { username: "Spiritual9", sunrays: 24 },
    { username: "droga2716", sunrays: 22 },
    { username: "teja0974", sunrays: 18 },
    { username: "topg_1818", sunrays: 17 },
    { username: "mango_00_00_", sunrays: 17 },
  ];

  return (
    <TierCard
      tierName="Luminary"
      minSunrays={20}
      holders={mockHolders}
      gradient="tier-luminary-gradient"
      glowClass="tier-glow-luminary"
    />
  );
}
