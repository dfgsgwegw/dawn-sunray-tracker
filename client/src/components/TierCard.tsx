import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sun, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Holder {
  username: string;
  sunrays: number;
}

interface TierCardProps {
  tierName: string;
  minSunrays: number;
  holders: Holder[];
  gradient: string;
  glowClass: string;
  badgeImage?: string;
}

export default function TierCard({ tierName, minSunrays, holders, gradient, glowClass, badgeImage }: TierCardProps) {
  const [expanded, setExpanded] = useState(false);
  const displayHolders = expanded ? holders : holders.slice(0, 3);

  return (
    <Card className="overflow-hidden">
      {badgeImage ? (
        <div className={`w-full aspect-[3/4] ${glowClass} overflow-hidden relative`}>
          <img 
            src={badgeImage} 
            alt={`${tierName} NFT`} 
            className="w-full h-full object-cover" 
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : (
        <div className={`w-full aspect-[3/4] ${gradient} ${glowClass} flex items-center justify-center`}>
          <Sun className="w-16 h-16 text-white" />
        </div>
      )}
      
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-2xl font-bold mb-1 font-[family-name:var(--font-display)]" data-testid={`text-tier-${tierName.toLowerCase()}`}>
            {tierName}
          </h3>
          <p className="text-sm text-muted-foreground">
            {minSunrays}+ Sunrays Required
          </p>
          <Badge variant="secondary" className="mt-2">
            {holders.length} Holders
          </Badge>
        </div>

        <div className="space-y-2">
          {displayHolders.map((holder, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-md bg-muted/30 hover-elevate"
              data-testid={`holder-${holder.username}-${idx}`}
            >
              <span className="font-medium truncate">{holder.username}</span>
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-primary" />
                <span className="font-semibold">{holder.sunrays}</span>
              </div>
            </div>
          ))}
        </div>

        {holders.length > 3 && (
          <Button
            variant="ghost"
            className="w-full mt-4"
            onClick={() => setExpanded(!expanded)}
            data-testid={`button-expand-${tierName.toLowerCase()}`}
          >
            {expanded ? (
              <>
                <ChevronUp className="w-4 h-4 mr-2" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-2" />
                View All {holders.length} Holders
              </>
            )}
          </Button>
        )}
      </div>
    </Card>
  );
}
