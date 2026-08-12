"use client";

import React, { useState } from "react";
import { treksData, Trek } from "@/data/treks";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { TrekCard } from "@/components/ui/TrekCard";
import { AnimatedGrid } from "@/components/ui/AnimatedGrid";
import { GradientDivider } from "@/components/ui/GradientDivider";
import { Compass } from "lucide-react";

type FilterCategory = "all" | "featured" | "treks" | "expeditions";

export const FeaturedTreksSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filteredTreks = treksData.filter((trek) => {
    if (activeFilter === "featured") return trek.featured;
    if (activeFilter === "treks") return trek.category === "Trek" || trek.category === "Alpine Meadow";
    if (activeFilter === "expeditions") return trek.category === "Expedition" || trek.category === "High Pass";
    return true;
  });

  return (
    <Section id="treks" padding="lg">
      <Container width="2xl" className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Heading
            eyebrow="Gangotri Sanctuary & Garhwal"
            subtitle="Handcrafted high-altitude treks and alpine expeditions led by native Uttarkashi mountain guides."
          >
            Featured Himalayan Trails
          </Heading>

          {/* Filter Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl glass-card border border-stone-300 dark:border-stone-800 self-start md:self-auto">
            {(
              [
                { id: "all", label: "All Routes" },
                { id: "featured", label: "Featured" },
                { id: "treks", label: "Classic Treks" },
                { id: "expeditions", label: "Expeditions & Passes" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? "bg-[#0B1F33] text-[#D9A441] shadow-sm"
                    : "text-[var(--fg-current)] hover:text-[#1E5F74]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <GradientDivider variant="himalayan" width="full" className="my-0" />

        {/* Treks Grid */}
        <AnimatedGrid cols={3} gap="lg">
          {filteredTreks.map((trek, idx) => (
            <TrekCard key={trek.id} trek={trek} priority={idx < 3} />
          ))}
        </AnimatedGrid>

        {filteredTreks.length === 0 && (
          <div className="text-center py-16 text-stone-500">
            <Compass className="w-10 h-10 mx-auto text-[#D9A441] mb-2" />
            <p>No routes found in this category.</p>
          </div>
        )}
      </Container>
    </Section>
  );
};
