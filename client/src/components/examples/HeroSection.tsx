import { useState } from "react";
import HeroSection from "../HeroSection";

export default function HeroSectionExample() {
  const [search, setSearch] = useState("");
  
  return (
    <HeroSection 
      searchValue={search} 
      onSearchChange={setSearch}
    />
  );
}
