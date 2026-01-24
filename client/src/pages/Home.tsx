import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import HeroSection from "@/components/HeroSection";
import StatsCards from "@/components/StatsCards";
import TierCard from "@/components/TierCard";
import LeaderboardList from "@/components/LeaderboardList";
import UpdateIndicator from "@/components/UpdateIndicator";
import TopPodium from "@/components/TopPodium";
import SearchResult from "@/components/SearchResult";
import { WeeklyWinnersModal } from "@/components/WeeklyWinnersModal";
import trailblazerBadge from "@assets/trailblazer_optimized.png";
import beaconBadge from "@assets/beacon_optimized.png";
import architectBadge from "@assets/architect_optimized.png";
import luminaryBadge from "@assets/luminary_optimized.png";
import keeperBadge from "@assets/keeper_optimized.png";
import solarSentinelBadge from "@assets/solar_sentinel.png";
import dawnAscendantBadge from "@assets/dawn_ascendant.png";

interface Holder {
  username: string;
  sunrays: number;
}

function getTier(sunrays: number): string {
  if (sunrays >= 35) return "Dawn Ascendant";
  if (sunrays >= 30) return "Solar Sentinel";
  if (sunrays >= 25) return "Keeper of the Flame";
  if (sunrays >= 20) return "Luminary";
  if (sunrays >= 15) return "Architect";
  if (sunrays >= 10) return "Beacon";
  if (sunrays >= 5) return "Trailblazer";
  return "Newcomer";
}

export default function Home() {
  const [searchValue, setSearchValue] = useState("");
  const [isWeeklyWinnersOpen, setIsWeeklyWinnersOpen] = useState(false);

  const { data: holders = [], isLoading } = useQuery<Holder[]>({
    queryKey: ['/api/leaderboard'],
    refetchInterval: 30000,
  });

  const filteredHolders = useMemo(() => {
    return holders.filter(holder =>
      holder.username.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [searchValue, holders]);

  const holdersWithTiers = useMemo(() => {
    return filteredHolders.map(holder => ({
      ...holder,
      tier: getTier(holder.sunrays)
    }));
  }, [filteredHolders]);

  const stats = useMemo(() => {
    const dawnAscendant = filteredHolders.filter(h => h.sunrays >= 35).length;
    const solarSentinel = filteredHolders.filter(h => h.sunrays >= 30).length;
    const keeper = filteredHolders.filter(h => h.sunrays >= 25).length;
    const luminary = filteredHolders.filter(h => h.sunrays >= 20).length;
    const architect = filteredHolders.filter(h => h.sunrays >= 15).length;
    const beacon = filteredHolders.filter(h => h.sunrays >= 10).length;
    const trailblazer = filteredHolders.filter(h => h.sunrays >= 5).length;
    const newcomer = filteredHolders.filter(h => h.sunrays >= 1 && h.sunrays < 5).length;
    
    return { dawnAscendant, solarSentinel, keeper, luminary, architect, beacon, trailblazer, newcomer };
  }, [filteredHolders]);

  const tierGroups = useMemo(() => {
    const dawnAscendant = filteredHolders.filter(h => h.sunrays >= 35);
    const solarSentinel = filteredHolders.filter(h => h.sunrays >= 30);
    const keeper = filteredHolders.filter(h => h.sunrays >= 25);
    const luminary = filteredHolders.filter(h => h.sunrays >= 20);
    const architect = filteredHolders.filter(h => h.sunrays >= 15);
    const beacon = filteredHolders.filter(h => h.sunrays >= 10);
    const trailblazer = filteredHolders.filter(h => h.sunrays >= 5);
    const newcomer = filteredHolders.filter(h => h.sunrays >= 1 && h.sunrays < 5);

    return { dawnAscendant, solarSentinel, keeper, luminary, architect, beacon, trailblazer, newcomer };
  }, [filteredHolders]);

  const top3 = useMemo(() => {
    return holdersWithTiers.slice(0, 3);
  }, [holdersWithTiers]);

  const searchedUser = useMemo(() => {
    if (!searchValue.trim()) return null;
    const exactMatch = holders.find(h => 
      h.username.toLowerCase() === searchValue.toLowerCase().trim()
    );
    if (exactMatch) {
      const rank = holders.findIndex(h => h.username === exactMatch.username) + 1;
      return {
        ...exactMatch,
        tier: getTier(exactMatch.sunrays),
        rank
      };
    }
    return null;
  }, [searchValue, holders]);

  // Calculate total NFTs: each person gets one NFT per tier they qualify for
  // So total = sum of all tier counts (Trailblazer + Beacon + Architect + Luminary + Keeper + Solar Sentinel + Dawn Ascendant)
  const totalNFTs = useMemo(() => {
    const trailblazer = holders.filter(h => h.sunrays >= 5).length;
    const beacon = holders.filter(h => h.sunrays >= 10).length;
    const architect = holders.filter(h => h.sunrays >= 15).length;
    const luminary = holders.filter(h => h.sunrays >= 20).length;
    const keeper = holders.filter(h => h.sunrays >= 25).length;
    const solarSentinel = holders.filter(h => h.sunrays >= 30).length;
    const dawnAscendant = holders.filter(h => h.sunrays >= 35).length;
    
    return trailblazer + beacon + architect + luminary + keeper + solarSentinel + dawnAscendant;
  }, [holders]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading leaderboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <HeroSection 
        searchValue={searchValue} 
        onSearchChange={setSearchValue} 
        totalNFTs={totalNFTs} 
        onOpenWeeklyWinners={() => setIsWeeklyWinnersOpen(true)}
      />
      
      <WeeklyWinnersModal 
        isOpen={isWeeklyWinnersOpen} 
        onClose={() => setIsWeeklyWinnersOpen(false)} 
      />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        {searchedUser && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-center font-[family-name:var(--font-display)]">
              Search Result
            </h2>
            <SearchResult 
              username={searchedUser.username}
              sunrays={searchedUser.sunrays}
              tier={searchedUser.tier}
              rank={searchedUser.rank}
            />
          </div>
        )}
        
        <StatsCards 
          stats={stats} 
          badgeImages={{
            dawnAscendant: dawnAscendantBadge,
            solarSentinel: solarSentinelBadge,
            keeper: keeperBadge,
            luminary: luminaryBadge,
            architect: architectBadge,
            beacon: beaconBadge,
            trailblazer: trailblazerBadge
          }}
        />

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
            {tierGroups.dawnAscendant.length > 0 && (
              <TierCard
                tierName="Dawn Ascendant"
                minSunrays={35}
                holders={tierGroups.dawnAscendant}
                gradient="tier-dawn-ascendant-gradient"
                glowClass="tier-glow-dawn-ascendant"
                badgeImage={dawnAscendantBadge}
              />
            )}
            {tierGroups.solarSentinel.length > 0 && (
              <TierCard
                tierName="Solar Sentinel"
                minSunrays={30}
                holders={tierGroups.solarSentinel}
                gradient="tier-solar-sentinel-gradient"
                glowClass="tier-glow-solar-sentinel"
                badgeImage={solarSentinelBadge}
              />
            )}
            {tierGroups.keeper.length > 0 && (
              <TierCard
                tierName="Keeper of the Flame"
                minSunrays={25}
                holders={tierGroups.keeper}
                gradient="tier-keeper-gradient"
                glowClass="tier-glow-keeper"
                badgeImage={keeperBadge}
              />
            )}
            {tierGroups.luminary.length > 0 && (
              <TierCard
                tierName="Luminary"
                minSunrays={20}
                holders={tierGroups.luminary}
                gradient="tier-luminary-gradient"
                glowClass="tier-glow-luminary"
                badgeImage={luminaryBadge}
              />
            )}
            {tierGroups.architect.length > 0 && (
              <TierCard
                tierName="Architect"
                minSunrays={15}
                holders={tierGroups.architect}
                gradient="tier-architect-gradient"
                glowClass="tier-glow-architect"
                badgeImage={architectBadge}
              />
            )}
            {tierGroups.beacon.length > 0 && (
              <TierCard
                tierName="Beacon"
                minSunrays={10}
                holders={tierGroups.beacon}
                gradient="tier-beacon-gradient"
                glowClass="tier-glow-beacon"
                badgeImage={beaconBadge}
              />
            )}
            {tierGroups.trailblazer.length > 0 && (
              <TierCard
                tierName="Trailblazer"
                minSunrays={5}
                holders={tierGroups.trailblazer}
                gradient="tier-trailblazer-gradient"
                glowClass="tier-glow-trailblazer"
                badgeImage={trailblazerBadge}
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

      <UpdateIndicator />
    </div>
  );
}
