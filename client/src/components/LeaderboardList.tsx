import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sun, Trophy, Medal, Award } from "lucide-react";

interface Holder {
  username: string;
  sunrays: number;
  tier: string;
}

interface LeaderboardListProps {
  holders: Holder[];
}

export default function LeaderboardList({ holders }: LeaderboardListProps) {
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
    if (rank === 1) return <Trophy className="w-5 h-5 text-tier-luminary" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-tier-architect" />;
    if (rank === 3) return <Award className="w-5 h-5 text-tier-beacon" />;
    return <span className="text-muted-foreground font-semibold w-5 text-center">{rank}</span>;
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6 font-[family-name:var(--font-display)]">
        Global Leaderboard
      </h2>
      <div className="space-y-2">
        {holders.map((holder, idx) => (
          <div
            key={idx}
            className={`flex items-center gap-4 p-4 rounded-md transition-colors ${
              idx % 2 === 0 ? 'bg-muted/20' : 'bg-transparent'
            } hover-elevate`}
            data-testid={`leaderboard-row-${idx}`}
          >
            <div className="flex items-center justify-center w-8">
              {getRankIcon(idx + 1)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate" data-testid={`text-username-${idx}`}>
                {holder.username}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-primary" />
              <span className="font-bold min-w-[2rem] text-right" data-testid={`text-sunrays-${idx}`}>
                {holder.sunrays}
              </span>
            </div>
            <Badge className={getTierColor(holder.tier)} data-testid={`badge-tier-${idx}`}>
              {holder.tier}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
