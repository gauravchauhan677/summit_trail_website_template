import React from "react";
import { Trek } from "@/data/treks";
import { Heading } from "@/components/ui/Heading";
import { CheckCircle2, Sparkles } from "lucide-react";

export interface TrekHighlightsProps {
  trek: Trek;
}

export const TrekHighlights: React.FC<TrekHighlightsProps> = ({ trek }) => {
  return (
    <section className="space-y-6">
      <Heading eyebrow="Trail Experiences" size="md">
        Key Highlights
      </Heading>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {trek.highlights.map((highlight, index) => (
          <div
            key={index}
            className="flex items-start space-x-3 p-4 rounded-xl glass-card border border-stone-200 dark:border-stone-800"
          >
            <CheckCircle2 className="w-5 h-5 text-[#D9A441] shrink-0 mt-0.5" />
            <span className="text-sm font-medium text-[var(--fg-current)] leading-snug">
              {highlight}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
