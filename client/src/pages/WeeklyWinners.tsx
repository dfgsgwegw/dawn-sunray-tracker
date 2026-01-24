import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Trophy, ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface WeeklyWinner {
  username: string;
  sunrays: number;
  eventName: string;
  date?: string;
}

export default function WeeklyWinners() {
  const [search, setSearch] = useState("");

  const { data: winners = [], isLoading } = useQuery<WeeklyWinner[]>({
    queryKey: ['/api/weekly-winners'],
    refetchInterval: 30000,
  });

  const filteredWinners = winners.filter((w) =>
    w.username.toLowerCase().includes(search.toLowerCase()) ||
    w.eventName.toLowerCase().includes(search.toLowerCase())
  );

  const groupedWinners = useMemo(() => {
    const groups: { [key: string]: WeeklyWinner[] } = {};
    winners.forEach((w) => {
      const event = w.eventName || "Weekly Event";
      if (!groups[event]) groups[event] = [];
      groups[event].push(w);
    });
    return groups;
  }, [winners]);

  const filteredGroups = useMemo(() => {
    const filtered: { [key: string]: WeeklyWinner[] } = {};
    Object.entries(groupedWinners).forEach(([event, eventWinners]) => {
      const filteredWinners = eventWinners.filter((w) =>
        w.username.toLowerCase().includes(search.toLowerCase()) ||
        w.eventName.toLowerCase().includes(search.toLowerCase())
      );
      if (filteredWinners.length > 0) {
        filtered[event] = filteredWinners;
      }
    });
    return filtered;
  }, [groupedWinners, search]);

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-[#0f172a] border-b border-primary/20 py-16 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <Link href="/">
            <Button variant="outline" className="mb-8 gap-2 bg-white/5 border-white/10 hover:bg-white/10 text-white">
              <ArrowLeft className="w-4 h-4" /> Back to Leaderboard
            </Button>
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="h-16 w-16 rounded-2xl bg-yellow-500/20 flex items-center justify-center border border-yellow-500/30">
                <Trophy className="w-10 h-10 text-yellow-500" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight font-[family-name:var(--font-display)] mb-2">
                  Weekly Event Winners
                </h1>
                {winners.length > 0 && winners[0].date && (
                  <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 text-sm px-3">
                    Latest Batch: {winners[0].date}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-12">
        <div className="relative mb-16">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
          <Input
            placeholder="Search winners, activities, or dates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-16 pl-14 pr-6 text-xl bg-card border-2 border-primary/10 focus-visible:border-primary shadow-xl rounded-2xl"
          />
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary" />
            <p className="text-muted-foreground font-medium text-lg">Fetching event data...</p>
          </div>
        ) : (
          <div className="space-y-24">
            {Object.entries(filteredGroups).map(([event, eventWinners]) => (
              <div key={event} className="group/event">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b-2 border-primary/10 pb-6">
                  <div className="space-y-2">
                    <h2 className="text-3xl font-black text-foreground font-[family-name:var(--font-display)] tracking-tight">
                      {event}
                    </h2>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-yellow-500 text-yellow-950 hover:bg-yellow-500 font-bold px-3">
                        {eventWinners.length} {eventWinners.length === 1 ? 'Winner' : 'Winners'}
                      </Badge>
                      <span className="text-muted-foreground font-semibold flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                        Weekly Event Activity
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {eventWinners.map((winner, idx) => (
                    <Card key={`${winner.username}-${idx}`} className="relative overflow-hidden hover:border-primary/50 transition-all duration-300 group/card hover-elevate bg-card border-2 shadow-sm hover:shadow-2xl hover:-translate-y-1">
                      <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover/card:bg-primary transition-colors" />
                      <CardContent className="p-8">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-3 flex-1 min-w-0">
                            <h3 className="text-2xl font-bold text-foreground group-hover/card:text-primary transition-colors truncate">
                              {winner.username}
                            </h3>
                            <div className="inline-flex items-center px-3 py-1 rounded-lg bg-primary/5 border border-primary/10 text-xs font-bold text-primary/70 uppercase tracking-widest">
                              Verified Winner
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2 shrink-0">
                            <div className="h-12 w-12 rounded-xl bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
                              <Trophy className="w-6 h-6 text-yellow-500" />
                            </div>
                            <div className="text-right">
                              <div className="text-3xl font-black text-primary">+{winner.sunrays}</div>
                              <div className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black">Sunrays</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
            
            {Object.keys(filteredGroups).length === 0 && (
              <Card className="p-20 text-center bg-muted/30 border-dashed border-2">
                <div className="max-w-md mx-auto space-y-4">
                  <Search className="w-16 h-16 text-muted-foreground mx-auto opacity-20" />
                  <p className="text-2xl font-bold text-muted-foreground">No matches found</p>
                  <p className="text-muted-foreground">We couldn't find any winners matching your search query. Try a different name or event.</p>
                  <Button variant="outline" onClick={() => setSearch("")} className="mt-4">
                    Clear Search
                  </Button>
                </div>
              </Card>
            )}
          </div>
        )}

        <div className="mt-32 p-12 rounded-[2rem] bg-card border-2 border-primary/10 text-center shadow-inner relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <h3 className="text-2xl font-bold mb-4 font-[family-name:var(--font-display)]">Want to see the raw data?</h3>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Access the full Google Spreadsheet to view historical records and all participant data.</p>
          <Button asChild size="lg" className="gap-3 h-16 px-10 text-xl font-black shadow-2xl shadow-primary/30">
            <a href="https://docs.google.com/spreadsheets/d/1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-6 h-6" /> Open Google Docs
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
