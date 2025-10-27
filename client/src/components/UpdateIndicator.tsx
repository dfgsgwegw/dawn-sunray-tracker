import { Badge } from "@/components/ui/badge";
import { RefreshCw } from "lucide-react";

export default function UpdateIndicator() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Badge 
        variant="secondary" 
        className="px-4 py-3 flex items-center gap-2 shadow-lg animate-pulse"
        data-testid="badge-update-indicator"
      >
        <RefreshCw className="w-4 h-4 animate-spin" />
        <span className="text-xs font-medium">Updates every 30 seconds</span>
      </Badge>
    </div>
  );
}
