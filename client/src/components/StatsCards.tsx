import { Card } from "@/components/ui/card";
import { Sun } from "lucide-react";

interface TierStats {
  dawnAscendant: number;
  solarSentinel: number;
  keeper: number;
  luminary: number;
  architect: number;
  beacon: number;
  trailblazer: number;
  newcomer: number;
}

interface BadgeImages {
  dawnAscendant?: string;
  solarSentinel?: string;
  keeper?: string;
  luminary?: string;
  architect?: string;
  beacon?: string;
  trailblazer?: string;
  newcomer?: string;
}

interface StatsCardsProps {
  stats: TierStats;
  badgeImages?: BadgeImages;
}

export default function StatsCards({ stats, badgeImages }: StatsCardsProps) {
  const tiers = [
    { name: "Dawn Ascendant", count: stats.dawnAscendant, color: "tier-dawn-ascendant", requirement: "35+ Sunrays", gradient: "tier-dawn-ascendant-gradient", badge: badgeImages?.dawnAscendant, key: "dawnAscendant" },
    { name: "Solar Sentinel", count: stats.solarSentinel, color: "tier-solar-sentinel", requirement: "30+ Sunrays", gradient: "tier-solar-sentinel-gradient", badge: badgeImages?.solarSentinel, key: "solarSentinel" },
    { name: "Keeper of the Flame", count: stats.keeper, color: "tier-keeper", requirement: "25+ Sunrays", gradient: "tier-keeper-gradient", badge: badgeImages?.keeper, key: "keeper" },
    { name: "Luminary", count: stats.luminary, color: "tier-luminary", requirement: "20+ Sunrays", gradient: "tier-luminary-gradient", badge: badgeImages?.luminary, key: "luminary" },
    { name: "Architect", count: stats.architect, color: "tier-architect", requirement: "15+ Sunrays", gradient: "tier-architect-gradient", badge: badgeImages?.architect, key: "architect" },
    { name: "Beacon", count: stats.beacon, color: "tier-beacon", requirement: "10+ Sunrays", gradient: "tier-beacon-gradient", badge: badgeImages?.beacon, key: "beacon" },
    { name: "Trailblazer", count: stats.trailblazer, color: "tier-trailblazer", requirement: "5+ Sunrays", gradient: "tier-trailblazer-gradient", badge: badgeImages?.trailblazer, key: "trailblazer" },
    { name: "Newcomer", count: stats.newcomer, color: "tier-newcomer", requirement: "1-4 Sunrays", gradient: "tier-newcomer-gradient", badge: badgeImages?.newcomer, key: "newcomer" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-8 gap-4 md:gap-6">
      {tiers.map((tier) => (
        <Card 
          key={tier.name} 
          className="p-6 hover-elevate"
          data-testid={`card-tier-${tier.name.toLowerCase()}`}
        >
          <div className="flex flex-col gap-3">
            <div className={`w-16 h-16 ${tier.badge ? '' : 'rounded-full'} ${tier.gradient} flex items-center justify-center overflow-hidden`}>
              {tier.badge ? (
                <img 
                  src={tier.badge} 
                  alt={`${tier.name} badge`} 
                  className="w-full h-full object-cover" 
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <Sun className="w-6 h-6 text-white" />
              )}
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-1" data-testid={`text-count-${tier.name.toLowerCase()}`}>
                {tier.count}
              </h3>
              <p className="text-sm font-semibold mb-1">{tier.name}</p>
              <p className="text-xs text-muted-foreground">{tier.requirement}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
