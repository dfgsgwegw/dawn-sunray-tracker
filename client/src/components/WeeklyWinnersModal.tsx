import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Trophy, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface WeeklyWinner {
  username: string;
  sunrays: number;
  eventName: string;
  date?: string;
}

interface WeeklyWinnersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WeeklyWinnersModal({ isOpen, onClose }: WeeklyWinnersModalProps) {
  const [search, setSearch] = useState("");

  const { data: winners = [], isLoading } = useQuery<WeeklyWinner[]>({
    queryKey: ['/api/weekly-winners'],
    refetchInterval: 30000,
    enabled: isOpen,
  });

  if (!isOpen) return null;

  const filteredWinners = winners.filter((w) =>
    w.username.toLowerCase().includes(search.toLowerCase()) ||
    w.eventName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
      <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl border-primary/20 bg-card/95 backdrop-blur-xl">
        <div className="p-6 border-b flex items-center justify-between bg-primary/5">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-yellow-500 animate-pulse" />
            <div>
              <h2 className="text-2xl font-bold font-[family-name:var(--font-display)]">Weekly Winners</h2>
              {winners.length > 0 && winners[0].date && (
                <p className="text-sm text-muted-foreground">Updated: {winners[0].date}</p>
              )}
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search winners or activity names..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-12 bg-muted/50 border-none text-base"
              autoFocus
            />
          </div>

          <ScrollArea className="h-[50vh] pr-4">
            <div className="space-y-3">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                </div>
              ) : filteredWinners.map((winner, idx) => (
                <div
                  key={`${winner.username}-${idx}`}
                  className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-all hover:scale-[1.01] active:scale-[0.99] group"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                      {winner.username}
                    </span>
                    <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20 text-sm font-bold px-3 py-1">
                      {winner.sunrays} Sunrays
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="px-2 py-0.5 rounded-md bg-primary/5 border border-primary/10 text-primary/80 font-medium">
                      Activity: {winner.eventName}
                    </span>
                  </div>
                </div>
              ))}
              {!isLoading && filteredWinners.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No winners found matching your search.
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        <div className="p-6 mt-auto border-t bg-primary/5 flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            className="flex-1 gap-2 h-12 text-base font-semibold"
            asChild
          >
            <a
              href="https://docs.google.com/spreadsheets/d/1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-4 h-4" />
              View Full Source
            </a>
          </Button>
          <Button
            className="flex-1 h-12 text-base font-bold shadow-lg shadow-primary/20"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </Card>
    </div>
  );
}
