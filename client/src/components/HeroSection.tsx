import { Link } from "wouter";
import { Search, ExternalLink, Trophy } from "lucide-react";
import { SiX } from "react-icons/si";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import backgroundImage from "@assets/1500x500 (1)_1759559352529.jpeg";
import creatorAvatar from "@assets/2Tb3-Ujx_400x400_1760602273491.jpg";

interface HeroSectionProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  totalNFTs?: number;
  onOpenWeeklyWinners?: () => void;
}

export default function HeroSection({ 
  searchValue, 
  onSearchChange, 
  totalNFTs = 57,
  onOpenWeeklyWinners
}: HeroSectionProps) {
  return (
    <div className="relative min-h-[400px] md:min-h-[500px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-background/80" />
      
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white font-[family-name:var(--font-display)]">
          DAWN Sunray Tracker
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Track your journey from Trailblazer to Luminary. Search by Discord username and discover your tier level.
        </p>
        
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by Discord username or ID..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-14 pl-12 pr-4 text-base bg-background/80 backdrop-blur-sm border-border/50 focus-visible:ring-primary"
            data-testid="input-search"
          />
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/weekly">
            <Button
              size="lg"
              className="bg-yellow-500 text-yellow-950 hover:bg-yellow-400 text-lg font-bold shadow-lg shadow-yellow-500/20 group h-14"
              data-testid="button-weekly-winners"
            >
              <Trophy className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
              <span>View Weekly Winners</span>
            </Button>
          </Link>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="text-lg font-bold shadow-lg h-14"
            data-testid="button-nft-marketplace"
          >
            <a
              href="https://magiceden.io/marketplace/gc9syubdmyfrulfbtbv2ke1hn5z9qszdxegtfbanutuc"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <span>View / Buy NFT Collection</span>
              <Badge variant="secondary" className="text-lg px-3 py-1" data-testid="badge-nft-count">
                {totalNFTs} NFTs
              </Badge>
              <ExternalLink className="w-5 h-5" />
            </a>
          </Button>
          
          <Button
            asChild
            variant="outline"
            className="bg-background/80 backdrop-blur-sm border-border/50"
            data-testid="button-dawn-x"
          >
            <a
              href="https://x.com/dawninternet"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <SiX className="w-4 h-4" />
              <span>Follow Dawn</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          <a
            href="https://x.com/lauda7916"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
            data-testid="link-creator"
          >
            <Avatar className="w-8 h-8 border-2 border-white/20">
              <AvatarImage 
                src={creatorAvatar} 
                alt="Creator"
              />
              <AvatarFallback>LA</AvatarFallback>
            </Avatar>
            <span className="text-sm">Created by @lauda7916</span>
            <SiX className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
