import { Card } from "@/components/ui/card";
import { Trophy, Medal, Award, Sun } from "lucide-react";

interface TopHolder {
  username: string;
  sunrays: number;
  tier: string;
}

interface TopPodiumProps {
  top3: TopHolder[];
}

export default function TopPodium({ top3 }: TopPodiumProps) {
  if (top3.length === 0) return null;

  const [first, second, third] = top3;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
      {second && (
        <Card className="p-6 md:order-1 hover-elevate">
          <div className="flex flex-col items-center text-center gap-3">
            <Medal className="w-12 h-12 text-tier-architect" />
            <div className="w-20 h-20 rounded-full bg-tier-architect/20 flex items-center justify-center">
              <span className="text-3xl font-bold">2</span>
            </div>
            <div className="w-full">
              <h3 className="font-bold text-lg truncate" data-testid="text-second-username">{second.username}</h3>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Sun className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold" data-testid="text-second-sunrays">{second.sunrays}</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {first && (
        <Card className="p-6 md:order-2 tier-glow-luminary border-tier-luminary/30 hover-elevate">
          <div className="flex flex-col items-center text-center gap-3">
            <Trophy className="w-16 h-16 text-tier-luminary" />
            <div className="w-24 h-24 rounded-full tier-luminary-gradient flex items-center justify-center">
              <span className="text-4xl font-bold text-white">1</span>
            </div>
            <div className="w-full">
              <h3 className="font-bold text-xl truncate" data-testid="text-first-username">{first.username}</h3>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Sun className="w-6 h-6 text-primary" />
                <span className="text-3xl font-bold" data-testid="text-first-sunrays">{first.sunrays}</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {third && (
        <Card className="p-6 md:order-3 hover-elevate">
          <div className="flex flex-col items-center text-center gap-3">
            <Award className="w-12 h-12 text-tier-beacon" />
            <div className="w-20 h-20 rounded-full bg-tier-beacon/20 flex items-center justify-center">
              <span className="text-3xl font-bold">3</span>
            </div>
            <div className="w-full">
              <h3 className="font-bold text-lg truncate" data-testid="text-third-username">{third.username}</h3>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Sun className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold" data-testid="text-third-sunrays">{third.sunrays}</span>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
