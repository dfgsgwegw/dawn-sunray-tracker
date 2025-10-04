import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import backgroundImage from "@assets/1500x500 (1)_1759557866940.jpeg";

interface HeroSectionProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

export default function HeroSection({ searchValue, onSearchChange }: HeroSectionProps) {
  return (
    <div className="relative min-h-[400px] md:min-h-[500px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-background" />
      
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white font-[family-name:var(--font-display)]">
          Sunray Achievement Tracker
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
      </div>
    </div>
  );
}
