import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Trophy, ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface WeeklyWinner {
  username: string;
  sunrays: number;
  eventName: string;
  date?: string;
  ceremony?: string;
}

export default function WeeklyWinners() {
  const [search, setSearch] = useState("");

  const { data: winners = [], isLoading } = useQuery<WeeklyWinner[]>({
    queryKey: ['/api/weekly-winners'],
    refetchInterval: 30000,
  });

  const ceremonyTitle = useMemo(() => {
    if (winners.length === 0) return "Weekly Event Winners";
    const note = winners.find(w => w.ceremony)?.ceremony || "";
    return note || "Weekly Event Winners";
  }, [winners]);

  const groupedWinners = useMemo(() => {
    const groups: { [key: string]: WeeklyWinner[] } = {};
    winners.forEach((w) => {
      const type = w.eventName || "Other";
      if (!groups[type]) groups[type] = [];
      groups[type].push(w);
    });
    return groups;
  }, [winners]);

  const filteredGroups = useMemo(() => {
    const filtered: { [key: string]: WeeklyWinner[] } = {};
    Object.entries(groupedWinners).forEach(([type, typeWinners]) => {
      const filteredWinners = typeWinners.filter((w) =>
        w.username.toLowerCase().includes(search.toLowerCase()) ||
        w.eventName.toLowerCase().includes(search.toLowerCase())
      );
      if (filteredWinners.length > 0) {
        filtered[type] = filteredWinners;
      }
    });
    return filtered;
  }, [groupedWinners, search]);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white pb-20 no-replit-branding">
      <div className="bg-[#020617] border-b border-primary/30 py-12 md:py-16 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(var(--primary-rgb),0.1),transparent)] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <Link href="/">
            <Button variant="outline" className="mb-6 gap-2 bg-white/5 border-white/20 hover:bg-white/10 text-white font-bold h-10 text-sm">
              <ArrowLeft className="w-4 h-4" /> Back to Leaderboard
            </Button>
          </Link>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-6">
              <div className="h-14 w-14 rounded-2xl bg-yellow-500/20 flex items-center justify-center border-2 border-yellow-500/40 shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                <Trophy className="w-8 h-8 text-yellow-500" />
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter font-[family-name:var(--font-display)] leading-tight">
                  {ceremonyTitle}
                </h1>
                <div className="flex flex-wrap items-center gap-3">
                  {winners.length > 0 && winners[0].date && (
                    <Badge className="bg-primary text-primary-foreground font-black px-3 py-1 text-xs tracking-wider rounded-lg shadow-lg shadow-primary/30 border-none">
                      WEEK OF {winners[0].date.toUpperCase()}
                    </Badge>
                  )}
                  <Badge variant="outline" className="text-white border-white/30 bg-white/10 font-bold px-3 py-1 text-xs rounded-lg backdrop-blur-md">
                    {winners.length} TOTAL WINNERS
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-12">
        <div className="relative mb-12">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/60" />
          <Input
            placeholder="Search winners or activities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-14 pl-14 pr-6 text-xl bg-[#1e293b]/50 border-2 border-primary/20 focus-visible:border-primary shadow-xl rounded-2xl font-bold placeholder:text-white/20 text-white backdrop-blur-sm"
          />
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)]" />
            <p className="text-primary font-bold text-lg tracking-widest uppercase animate-pulse">Syncing Winners...</p>
          </div>
        ) : (
          <div className="space-y-20">
            {Object.entries(filteredGroups).map(([type, typeWinners]) => (
              <div key={type} className="group/event relative">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 relative z-10">
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <div className="h-6 w-1.5 bg-primary rounded-full shadow-[0_0_15px_rgba(var(--primary-rgb),0.6)]" />
                      <h2 className="text-xl md:text-2xl font-black text-white font-[family-name:var(--font-display)] tracking-tighter drop-shadow-lg uppercase">
                        {type}
                      </h2>
                    </div>
                  </div>
                  <Badge className="bg-yellow-500 text-yellow-950 hover:bg-yellow-400 font-black px-3 py-1 text-xs rounded-lg shadow-[0_10px_25px_rgba(234,179,8,0.2)] border-none">
                    {typeWinners.length} WINNERS
                  </Badge>
                </div>
                
                <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {typeWinners.map((winner, idx) => (
                    <Card key={`${winner.username}-${idx}`} className="relative overflow-hidden transition-all duration-300 group/card bg-[#1e293b]/40 border border-white/5 hover:border-primary/40 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 rounded-xl active:scale-[0.98]">
                      <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover/card:bg-primary transition-colors" />
                      <CardContent className="p-4 md:p-5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base font-bold text-white group-hover/card:text-primary transition-colors truncate tracking-tight">
                              {winner.username}
                            </h3>
                            <div className="inline-flex items-center mt-0.5 text-[9px] uppercase tracking-widest text-white/40 font-black">
                              Verified Winner
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <div className="text-right">
                              <div className="text-xl font-black text-primary drop-shadow-[0_0_10px_rgba(var(--primary-rgb),0.3)]">+{winner.sunrays}</div>
                              <div className="text-[7px] text-white/30 uppercase tracking-[0.2em] font-black leading-none">Rays</div>
                            </div>
                            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 group-hover/card:border-primary/40 transition-all">
                              <Trophy className="w-4 h-4 text-primary/70 group-hover/card:text-primary transition-colors" />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-32 p-12 rounded-[3rem] bg-gradient-to-br from-[#0f172a] to-[#020617] border-2 border-primary/20 text-center shadow-[0_40px_80px_rgba(0,0,0,0.4)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="relative z-10 space-y-8">
            <div className="space-y-3">
              <h3 className="text-3xl md:text-4xl font-black text-white font-[family-name:var(--font-display)] tracking-tighter drop-shadow-xl">
                Deep Data Access
              </h3>
              <p className="text-lg text-white/50 font-bold max-w-xl mx-auto leading-relaxed">
                Access the original Google Spreadsheet to view historical records and all participant data.
              </p>
            </div>
            <Button asChild size="lg" className="h-16 px-10 text-xl font-black shadow-[0_15px_40px_rgba(var(--primary-rgb),0.4)] hover:shadow-[0_20px_50px_rgba(var(--primary-rgb),0.6)] hover:-translate-y-2 transition-all rounded-2xl bg-primary text-primary-foreground border-none">
              <a href="https://docs.google.com/spreadsheets/d/1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                <ExternalLink className="w-6 h-6" /> 
                Open Sheet
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
