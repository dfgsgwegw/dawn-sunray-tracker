import { useState } from "react";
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

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary/5 border-b border-primary/10 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Leaderboard
            </Button>
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <Trophy className="w-10 h-10 text-yellow-500" />
            <h1 className="text-4xl font-bold font-[family-name:var(--font-display)]">Weekly Winners</h1>
          </div>
          {winners.length > 0 && winners[0].date && (
            <p className="text-muted-foreground text-lg">Last Updated: {winners[0].date}</p>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-8">
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search winners or activities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-14 pl-12 pr-4 text-lg bg-background border-primary/20 shadow-sm"
          />
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredWinners.map((winner, idx) => (
              <Card key={`${winner.username}-${idx}`} className="hover:border-primary/40 transition-all group">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {winner.username}
                      </h3>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/10">
                          {winner.eventName}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-yellow-600">+{winner.sunrays}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Sunrays</div>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
                        <Trophy className="w-5 h-5 text-yellow-500" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredWinners.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                <p className="text-xl">No winners found matching your search.</p>
              </div>
            )}
          </div>
        )}

        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg" className="gap-2">
            <a href="https://docs.google.com/spreadsheets/d/1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" /> View Data on Google Docs
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
