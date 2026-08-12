"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Trek, TrekDifficulty } from "@/data/treks";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  getOptimizedImagePath,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";
import { Clock, Mountain, MapPin, Star, ArrowUpRight } from "lucide-react";

export interface TrekCardProps {
  trek: Trek;
  priority?: boolean;
}

const difficultyBadgeMap: Record<
  TrekDifficulty,
  { variant: "accent" | "secondary" | "primary" | "outline" | "glass"; colorClass: string }
> = {
  "Easy-Moderate": {
    variant: "glass",
    colorClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  Moderate: {
    variant: "secondary",
    colorClass: "bg-[#1E5F74]/15 text-[#1E5F74] dark:text-[#60A5FA] border-[#1E5F74]/30",
  },
  Challenging: {
    variant: "accent",
    colorClass: "bg-[#D9A441]/15 text-[#B88528] dark:text-[#D9A441] border-[#D9A441]/30",
  },
  Strenuous: {
    variant: "outline",
    colorClass: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30",
  },
  Extreme: {
    variant: "primary",
    colorClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
  },
};

export const TrekCard: React.FC<TrekCardProps> = ({ trek, priority = false }) => {
  const diffStyle = difficultyBadgeMap[trek.difficulty];
  const imagePath = getOptimizedImagePath(
    trek.image.category,
    trek.image.filename,
    960,
    "webp"
  );

  return (
    <div className="group rounded-2xl overflow-hidden glass-card border border-stone-200/70 dark:border-stone-800 flex flex-col h-full hover:shadow-himalayan-lg transition-all duration-300 transform hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-60 w-full overflow-hidden bg-[#0B1F33]">
        <Image
          src={imagePath}
          alt={generateAltText(trek.title, trek.category)}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out z-0"
        />

        {/* Top Badges Overlay */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md border shadow-xs ${diffStyle.colorClass}`}
          >
            {trek.difficulty}
          </span>

          <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-medium border border-white/10">
            <Star className="w-3.5 h-3.5 text-[#D9A441] fill-[#D9A441]" />
            <span>{trek.rating}</span>
            <span className="text-stone-400">({trek.reviewCount})</span>
          </div>
        </div>

        {/* Category Pill */}
        <div className="absolute bottom-3 left-3 pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg bg-[#0B1F33]/80 backdrop-blur-md text-[#D9A441] text-[11px] font-semibold tracking-wider uppercase border border-[#D9A441]/30">
            {trek.category}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading font-extrabold text-xl text-[var(--fg-current)] group-hover:text-[#1E5F74] transition-colors leading-tight">
              {trek.title}
            </h3>
          </div>

          <p className="text-xs font-medium text-[#1E5F74] dark:text-[#60A5FA]">
            {trek.subtitle}
          </p>

          <p className="text-sm text-[var(--muted-current)] line-clamp-2 leading-relaxed">
            {trek.shortDescription}
          </p>
        </div>

        {/* Specs Pill Bar */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-stone-200/60 dark:border-stone-800 text-xs text-[var(--fg-current)] font-medium">
          <div className="flex items-center space-x-2 bg-stone-100/60 dark:bg-stone-800/40 p-2 rounded-lg">
            <Clock className="w-4 h-4 text-[#D9A441] shrink-0" />
            <span className="truncate">{trek.duration}</span>
          </div>

          <div className="flex items-center space-x-2 bg-stone-100/60 dark:bg-stone-800/40 p-2 rounded-lg">
            <Mountain className="w-4 h-4 text-[#1E5F74] shrink-0" />
            <span className="truncate">{trek.maxAltitude}</span>
          </div>
        </div>

        {/* Pricing & CTA Action */}
        <div className="pt-2 flex items-center justify-between gap-3 border-t border-stone-200/60 dark:border-stone-800">
          <div>
            <span className="text-[11px] text-[var(--muted-current)] block uppercase tracking-wider font-semibold">
              Starting From
            </span>
            <div className="flex items-baseline space-x-2">
              <span className="font-heading font-black text-xl text-[#0B1F33] dark:text-white">
                ₹{trek.price.toLocaleString("en-IN")}
              </span>
              {trek.originalPrice && (
                <span className="text-xs text-stone-400 line-through">
                  ₹{trek.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
          </div>

          <Button
            href={`#trek-${trek.id}`}
            variant="accent"
            size="sm"
            rightIcon={<ArrowUpRight className="w-4 h-4" />}
          >
            Explore
          </Button>
        </div>
      </div>
    </div>
  );
};
