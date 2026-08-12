"use client";

import React, { useState, useMemo } from "react";
import { Trek, TrekDifficulty } from "@/data/treks";
import { TrekCard } from "@/components/ui/TrekCard";
import { AnimatedGrid } from "@/components/ui/AnimatedGrid";
import { Search, SlidersHorizontal, Compass } from "lucide-react";

export interface TreksListingClientProps {
  treks: Trek[];
}

type SortOption = "featured" | "price-asc" | "price-desc" | "duration-asc" | "rating-desc";

export const TreksListingClient: React.FC<TreksListingClientProps> = ({ treks }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredTreks = useMemo(() => {
    return treks
      .filter((trek) => {
        // Search Filter
        const matchesSearch =
          searchQuery === "" ||
          trek.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          trek.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          trek.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());

        // Difficulty Filter
        const matchesDifficulty =
          selectedDifficulty === "all" || trek.difficulty === selectedDifficulty;

        // Category Filter
        const matchesCategory =
          selectedCategory === "all" || trek.category === selectedCategory;

        return matchesSearch && matchesDifficulty && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "duration-asc") return a.durationDays - b.durationDays;
        if (sortBy === "rating-desc") return b.rating - a.rating;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [treks, searchQuery, selectedDifficulty, selectedCategory, sortBy]);

  return (
    <div className="space-y-8">
      {/* Search Bar & Filter Controls Container */}
      <div className="p-6 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-4 shadow-sm">
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* Live Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search treks by name, peak, or region (e.g. Kedartal, Tapovan, Harsil)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent text-sm text-[var(--fg-current)] focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center space-x-2 shrink-0 w-full md:w-auto">
            <SlidersHorizontal className="w-4 h-4 text-[#1E5F74]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-100 dark:bg-stone-800 text-xs font-heading font-semibold text-[var(--fg-current)] focus:outline-none focus:ring-2 focus:ring-[#D9A441] cursor-pointer"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="rating-desc">Sort by: Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="duration-asc">Duration: Shortest First</option>
            </select>
          </div>
        </div>

        {/* Difficulty Pill Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-200/60 dark:border-stone-800">
          <span className="text-xs font-semibold text-[var(--muted-current)] mr-2">
            Difficulty:
          </span>
          {[
            "all",
            "Easy-Moderate",
            "Moderate",
            "Challenging",
            "Strenuous",
            "Extreme",
          ].map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
                selectedDifficulty === diff
                  ? "bg-[#0B1F33] text-[#D9A441] shadow-xs"
                  : "bg-stone-100 dark:bg-stone-800/60 text-[var(--fg-current)] hover:bg-stone-200 dark:hover:bg-stone-700"
              }`}
            >
              {diff === "all" ? "All Levels" : diff}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-[var(--muted-current)] font-medium">
        <span>Showing {filteredTreks.length} Himalayan routes</span>
        {(searchQuery || selectedDifficulty !== "all" || selectedCategory !== "all") && (
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedDifficulty("all");
              setSelectedCategory("all");
            }}
            className="text-[#1E5F74] dark:text-[#60A5FA] underline cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Treks Grid */}
      {filteredTreks.length > 0 ? (
        <AnimatedGrid cols={3} gap="lg">
          {filteredTreks.map((trek, idx) => (
            <TrekCard key={trek.id} trek={trek} priority={idx < 3} />
          ))}
        </AnimatedGrid>
      ) : (
        <div className="text-center py-16 p-8 glass-card rounded-2xl border border-stone-300 dark:border-stone-800 space-y-3">
          <Compass className="w-10 h-10 mx-auto text-[#D9A441]" />
          <h3 className="font-heading font-bold text-lg">No matching routes found</h3>
          <p className="text-xs text-stone-400">
            Try adjusting your search query or clearing difficulty filters.
          </p>
        </div>
      )}
    </div>
  );
};
