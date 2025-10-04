import { Badge } from "@/components/ui/badge";
import { Calendar, RefreshCw } from "lucide-react";

interface UpdateIndicatorProps {
  lastUpdate: string;
  nextUpdate: string;
}

export default function UpdateIndicator({ lastUpdate, nextUpdate }: UpdateIndicatorProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Badge 
        variant="secondary" 
        className="px-4 py-3 flex flex-col gap-2 items-start shadow-lg"
        data-testid="badge-update-indicator"
      >
        <div className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          <span className="text-xs">Last Updated: {lastUpdate}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span className="text-xs">Next Update: {nextUpdate}</span>
        </div>
      </Badge>
    </div>
  );
}
