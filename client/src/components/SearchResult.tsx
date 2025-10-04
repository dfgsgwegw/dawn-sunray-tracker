import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sun, Trophy, Medal, Award } from "lucide-react";

interface SearchResultProps {
  username: string;
  sunrays: number;
  tier: string;
  rank: number;
}

export default function SearchResult({ username, sunrays, tier, rank }: SearchResultProps) {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Luminary": return "bg-tier-luminary text-tier-luminary-foreground";
      case "Architect": return "bg-tier-architect text-tier-architect-foreground";
      case "Beacon": return "bg-tier-beacon text-tier-beacon-foreground";
      case "Trailblazer": return "bg-tier-trailblazer text-tier-trailblazer-foreground";
      default: return "bg-tier-newcomer text-tier-newcomer-foreground";
    }
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-tier-luminary" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-tier-architect" />;
    if (rank === 3) return <Award className="w-6 h-6 text-tier-beacon" />;
    return null;
  };

  return (
    <Card className="p-6 border-2 border-primary/50 bg-card/50 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center justify-center min-w-[4rem]">
            {getRankIcon(rank) || (
              <span className="text-4xl font-bold text-primary">#{rank}</span>
            )}
            <span className="text-xs text-muted-foreground mt-1">Rank</span>
          </div>
          <div className="border-l border-border h-16" />
          <div>
            <p className="text-xl font-bold mb-1" data-testid="text-search-result-username">
              {username}
            </p>
            <Badge className={getTierColor(tier)} data-testid="badge-search-result-tier">
              {tier}
            </Badge>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 bg-primary/10 px-6 py-3 rounded-lg">
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-primary" />
            <span className="text-2xl font-bold text-primary" data-testid="text-search-result-sunrays">
              {sunrays}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">Sun Rays</span>
        </div>
      </div>
    </Card>
  );
}
