import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Trophy, ExternalLink } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarInput,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";

interface WeeklyWinner {
  username: string;
  sunrays: number;
  eventName: string;
  date?: string;
}

export function AppSidebar() {
  const [search, setSearch] = useState("");

  const { data: winners = [] } = useQuery<WeeklyWinner[]>({
    queryKey: ['/api/weekly-winners'],
    refetchInterval: 30000,
  });

  const filteredWinners = winners.filter((w) =>
    w.username.toLowerCase().includes(search.toLowerCase()) ||
    w.eventName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Sidebar side="right" className="border-l border-border/50 bg-sidebar/95 backdrop-blur-xl shadow-2xl">
      <SidebarHeader className="p-6 border-b border-border/20">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <h2 className="text-xl font-bold font-[family-name:var(--font-display)]">Weekly Winners</h2>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <SidebarInput
            placeholder="Search winners or events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-muted/50 border-none"
          />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-6 mb-2 flex justify-between items-center">
            <span>Current Week</span>
            {winners.length > 0 && winners[0].date && (
              <span className="text-[10px] opacity-50">{winners[0].date}</span>
            )}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <ScrollArea className="h-[calc(100vh-280px)] px-4">
              <div className="space-y-3">
                {filteredWinners.map((winner, idx) => (
                  <div
                    key={`${winner.username}-${idx}`}
                    className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-foreground truncate max-w-[140px]">
                        {winner.username}
                      </span>
                      <span className="text-xs font-bold text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-full">
                        {winner.sunrays} Rays
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {winner.eventName}
                    </div>
                  </div>
                ))}
                {filteredWinners.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground py-8">
                    No winners found
                  </p>
                )}
              </div>
            </ScrollArea>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <div className="p-6 mt-auto border-t border-border/50">
        <a
          href="https://docs.google.com/spreadsheets/d/1x59HQrMS_KqnRmJYLd4Hk7j1VmVur7pLRTGIdsqcK7s"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full p-3 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium"
        >
          <ExternalLink className="w-4 h-4" />
          View Good Docs Source
        </a>
      </div>
    </Sidebar>
  );
}
