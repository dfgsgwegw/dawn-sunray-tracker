import TopPodium from "../TopPodium";

export default function TopPodiumExample() {
  const mockTop3 = [
    { username: "Spiritual9", sunrays: 24, tier: "Luminary" },
    { username: "droga2716", sunrays: 22, tier: "Luminary" },
    { username: "teja0974", sunrays: 18, tier: "Architect" },
  ];

  return <TopPodium top3={mockTop3} />;
}
