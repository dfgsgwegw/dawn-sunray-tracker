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
    <div className="min-h-screen bg-[#020617] text-white pb-20">
      <div className="bg-[#0f172a] border-b border-primary/30 py-20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(var(--primary-rgb),0.15),transparent)] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <Link href="/">
            <Button variant="outline" className="mb-10 gap-2 bg-white/5 border-white/20 hover:bg-white/10 text-white font-bold h-12">
              <ArrowLeft className="w-5 h-5" /> Back to Leaderboard
            </Button>
          </Link>
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-8">
              <div className="h-20 w-20 rounded-3xl bg-yellow-500/20 flex items-center justify-center border-2 border-yellow-500/40 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
                <Trophy className="w-12 h-12 text-yellow-500" />
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter font-[family-name:var(--font-display)] leading-none drop-shadow-2xl">
                  {ceremonyTitle}
                </h1>
                <div className="flex flex-wrap items-center gap-4">
                  {winners.length > 0 && winners[0].date && (
                    <Badge className="bg-primary text-primary-foreground font-black px-4 py-1.5 text-base tracking-wider rounded-xl shadow-lg shadow-primary/30 border-none">
                      WEEK OF {winners[0].date.toUpperCase()}
                    </Badge>
                  )}
                  <Badge variant="outline" className="text-white border-white/30 bg-white/10 font-bold px-4 py-1.5 text-base rounded-xl backdrop-blur-md">
                    {winners.length} TOTAL WINNERS
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-16">
        <div className="relative mb-20">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-8 h-8 text-primary" />
          <Input
            placeholder="Search winners, activities, or dates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-24 pl-18 pr-8 text-3xl bg-[#1e293b]/50 border-4 border-primary/20 focus-visible:border-primary shadow-2xl rounded-[3rem] font-black placeholder:text-white/20 text-white backdrop-blur-sm"
          />
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-40 space-y-6">
            <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-primary shadow-[0_0_60px_rgba(var(--primary-rgb),0.5)]" />
            <p className="text-primary font-black text-3xl tracking-widest uppercase animate-pulse">Syncing Winners...</p>
          </div>
        ) : (
          <div className="space-y-40">
            {Object.entries(filteredGroups).map(([type, typeWinners]) => (
              <div key={type} className="group/event relative">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 relative z-10">
                  <div className="space-y-6">
                    <div className="flex items-center gap-6">
                      <div className="h-14 w-4 bg-primary rounded-full shadow-[0_0_30px_rgba(var(--primary-rgb),0.8)]" />
                      <h2 className="text-5xl md:text-6xl font-black text-white font-[family-name:var(--font-display)] tracking-tighter drop-shadow-xl">
                        {type}
                      </h2>
                    </div>
                    <p className="text-2xl text-white/60 font-bold tracking-tight pl-10">
                      Top performers in the {type} category
                    </p>
                  </div>
                  <Badge className="bg-yellow-500 text-yellow-950 hover:bg-yellow-400 font-black px-8 py-3 text-2xl rounded-[1.5rem] shadow-[0_15px_40px_rgba(234,179,8,0.3)] border-none transition-transform hover:scale-105">
                    {typeWinners.length} WINNERS
                  </Badge>
                </div>
                
                <div className="grid gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {typeWinners.map((winner, idx) => (
                    <Card key={`${winner.username}-${idx}`} className="relative overflow-hidden transition-all duration-500 group/card bg-[#1e293b]/40 border-4 border-white/5 hover:border-primary/50 shadow-2xl hover:shadow-[0_50px_100px_rgba(0,0,0,0.4)] rounded-[2.5rem] hover:scale-[1.05] hover:-translate-y-2 active:scale-95">
                      <div className="absolute top-0 left-0 w-2 h-full bg-primary/20 group-hover/card:bg-primary transition-colors" />
                      <CardContent className="p-12">
                        <div className="flex flex-col gap-8">
                          <div className="flex items-start justify-between gap-6">
                            <div className="h-16 w-16 rounded-[1.25rem] bg-primary/10 flex items-center justify-center border-2 border-primary/20 group-hover/card:bg-primary/20 group-hover/card:border-primary transition-all">
                              <Trophy className="w-8 h-8 text-primary group-hover/card:scale-110 transition-transform" />
                            </div>
                            <div className="text-right">
                              <div className="text-5xl font-black text-primary drop-shadow-[0_0_20px_rgba(var(--primary-rgb),0.4)]">+{winner.sunrays}</div>
                              <div className="text-xs text-white/40 uppercase tracking-[0.4em] font-black mt-1">Sunrays</div>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <h3 className="text-4xl font-black text-white leading-none break-words tracking-tight group-hover/card:text-primary transition-colors">
                              {winner.username}
                            </h3>
                            <div className="inline-flex items-center px-5 py-2 rounded-2xl bg-white/5 border-2 border-white/10 font-black text-sm uppercase tracking-widest text-white/50 group-hover/card:bg-primary/20 group-hover/card:border-primary/30 group-hover/card:text-primary transition-all">
                              Verified Winner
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

        <div className="mt-40 p-20 rounded-[5rem] bg-gradient-to-br from-[#0f172a] to-[#020617] border-4 border-primary/30 text-center shadow-[0_60px_120px_rgba(0,0,0,0.5)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="relative z-10 space-y-12">
            <div className="space-y-6">
              <h3 className="text-5xl md:text-6xl font-black text-white font-[family-name:var(--font-display)] tracking-tighter drop-shadow-2xl">
                Deep Data Access
              </h3>
              <p className="text-2xl text-white/60 font-bold max-w-3xl mx-auto leading-relaxed">
                Want to see the complete history? Access the original Google Spreadsheet to view all records, ceremonies, and historical Sunray awards.
              </p>
            </div>
            <Button asChild size="lg" className="h-24 px-16 text-3xl font-black shadow-[0_25px_60px_rgba(var(--primary-rgb),0.5)] hover:shadow-[0_35px_80px_rgba(var(--primary-rgb),0.7)] hover:-translate-y-3 transition-all rounded-[2.5rem] bg-primary text-primary-foreground border-none">
              <a href="https://docs.google.com/spreadsheets/d/1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6">
                <ExternalLink className="w-10 h-10" /> 
                Open Source Sheet
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
