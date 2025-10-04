import { useState, useMemo } from "react";
import HeroSection from "@/components/HeroSection";
import StatsCards from "@/components/StatsCards";
import TierCard from "@/components/TierCard";
import LeaderboardList from "@/components/LeaderboardList";
import UpdateIndicator from "@/components/UpdateIndicator";
import TopPodium from "@/components/TopPodium";

//todo: remove mock functionality - replace with real Google Sheets data
const mockHolders = [
  { username: "Spiritual9", sunrays: 24 },
  { username: "droga2716", sunrays: 22 },
  { username: "teja0974", sunrays: 18 },
  { username: "topg_1818", sunrays: 17 },
  { username: "mango_00_00_", sunrays: 17 },
  { username: "JohanRT", sunrays: 16 },
  { username: "Floooooht / oooooooooooooooooooohhh", sunrays: 15 },
  { username: "saubhagya", sunrays: 12 },
  { username: "bugfixcity_", sunrays: 11 },
  { username: "cryptoshark2222", sunrays: 11 },
  { username: "m_mesrega", sunrays: 10 },
  { username: "poolbody", sunrays: 10 },
  { username: "0xmouse69", sunrays: 10 },
  { username: "Bihidename", sunrays: 9 },
  { username: "SaraE / sara99n", sunrays: 9 },
  { username: "Veeekthorr", sunrays: 9 },
  { username: "aleksandr.ks", sunrays: 8 },
  { username: "tello1538", sunrays: 8 },
  { username: "lazylads.", sunrays: 7 },
  { username: "lauda0240", sunrays: 7 },
  { username: "lawal18", sunrays: 6 },
  { username: "omdel", sunrays: 6 },
  { username: "Hammad", sunrays: 5 },
  { username: "0xrbxyz", sunrays: 5 },
  { username: "maxii___", sunrays: 5 },
  { username: "Yacuk98", sunrays: 5 },
  { username: "Taajudeen", sunrays: 4 },
  { username: "0xbangs", sunrays: 4 },
  { username: "grae1895", sunrays: 4 },
  { username: "Crytanz", sunrays: 3 },
  { username: "xuanxuan8833", sunrays: 3 },
  { username: "venom09798", sunrays: 2 },
  { username: "Perez", sunrays: 2 },
  { username: "Franvi", sunrays: 1 },
  { username: "gemzkie03", sunrays: 1 },
];

function getTier(sunrays: number): string {
  if (sunrays >= 20) return "Luminary";
  if (sunrays >= 15) return "Architect";
  if (sunrays >= 10) return "Beacon";
  if (sunrays >= 5) return "Trailblazer";
  return "Newcomer";
}

export default function Home() {
  const [searchValue, setSearchValue] = useState("");

  const filteredHolders = useMemo(() => {
    return mockHolders.filter(holder =>
      holder.username.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [searchValue]);

  const holdersWithTiers = useMemo(() => {
    return filteredHolders.map(holder => ({
      ...holder,
      tier: getTier(holder.sunrays)
    }));
  }, [filteredHolders]);

  const stats = useMemo(() => {
    const luminary = filteredHolders.filter(h => h.sunrays >= 20).length;
    const architect = filteredHolders.filter(h => h.sunrays >= 15 && h.sunrays < 20).length;
    const beacon = filteredHolders.filter(h => h.sunrays >= 10 && h.sunrays < 15).length;
    const trailblazer = filteredHolders.filter(h => h.sunrays >= 5 && h.sunrays < 10).length;
    const newcomer = filteredHolders.filter(h => h.sunrays < 5).length;
    
    return { luminary, architect, beacon, trailblazer, newcomer };
  }, [filteredHolders]);

  const tierGroups = useMemo(() => {
    const luminary = filteredHolders.filter(h => h.sunrays >= 20);
    const architect = filteredHolders.filter(h => h.sunrays >= 15 && h.sunrays < 20);
    const beacon = filteredHolders.filter(h => h.sunrays >= 10 && h.sunrays < 15);
    const trailblazer = filteredHolders.filter(h => h.sunrays >= 5 && h.sunrays < 10);
    const newcomer = filteredHolders.filter(h => h.sunrays < 5);

    return { luminary, architect, beacon, trailblazer, newcomer };
  }, [filteredHolders]);

  const top3 = useMemo(() => {
    return holdersWithTiers.slice(0, 3);
  }, [holdersWithTiers]);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection searchValue={searchValue} onSearchChange={setSearchValue} />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        <StatsCards stats={stats} />

        <div className="mt-12 md:mt-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center font-[family-name:var(--font-display)]">
            Top Performers
          </h2>
          <TopPodium top3={top3} />
        </div>

        <div className="mt-12 md:mt-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center font-[family-name:var(--font-display)]">
            Holders by Tier
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {tierGroups.luminary.length > 0 && (
              <TierCard
                tierName="Luminary"
                minSunrays={20}
                holders={tierGroups.luminary}
                gradient="tier-luminary-gradient"
                glowClass="tier-glow-luminary"
              />
            )}
            {tierGroups.architect.length > 0 && (
              <TierCard
                tierName="Architect"
                minSunrays={15}
                holders={tierGroups.architect}
                gradient="tier-architect-gradient"
                glowClass="tier-glow-architect"
              />
            )}
            {tierGroups.beacon.length > 0 && (
              <TierCard
                tierName="Beacon"
                minSunrays={10}
                holders={tierGroups.beacon}
                gradient="tier-beacon-gradient"
                glowClass="tier-glow-beacon"
              />
            )}
            {tierGroups.trailblazer.length > 0 && (
              <TierCard
                tierName="Trailblazer"
                minSunrays={5}
                holders={tierGroups.trailblazer}
                gradient="tier-trailblazer-gradient"
                glowClass="tier-glow-trailblazer"
              />
            )}
            {tierGroups.newcomer.length > 0 && (
              <TierCard
                tierName="Newcomer"
                minSunrays={1}
                holders={tierGroups.newcomer}
                gradient="tier-newcomer-gradient"
                glowClass=""
              />
            )}
          </div>
        </div>

        {holdersWithTiers.length > 0 && (
          <div className="mt-12 md:mt-20">
            <LeaderboardList holders={holdersWithTiers} />
          </div>
        )}

        {searchValue && filteredHolders.length === 0 && (
          <div className="mt-12 text-center py-12">
            <p className="text-xl text-muted-foreground">
              No holders found matching "{searchValue}"
            </p>
          </div>
        )}
      </div>

      <UpdateIndicator lastUpdate="October 1, 2025" nextUpdate="Sunday, October 6" />
    </div>
  );
}
