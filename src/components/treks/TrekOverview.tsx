import React from "react";
import { Trek } from "@/data/treks";
import { Heading } from "@/components/ui/Heading";
import { Compass, ShieldCheck } from "lucide-react";

export interface TrekOverviewProps {
  trek: Trek;
}

export const TrekOverview: React.FC<TrekOverviewProps> = ({ trek }) => {
  return (
    <section className="space-y-6">
      <Heading eyebrow="Route Overview" size="lg">
        About {trek.title}
      </Heading>

      <div className="space-y-4 text-base text-[var(--muted-current)] leading-relaxed font-normal">
        {trek.overview.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* Quick Trail Facts Box */}
      <div className="p-6 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-4">
        <h4 className="font-heading font-bold text-base text-[var(--fg-current)] flex items-center space-x-2">
          <Compass className="w-5 h-5 text-[#D9A441]" />
          <span>Trail Summary & Permit Essentials</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>
              <strong>Forest Permit:</strong> Required (Organized by Uttarkashi Desk)
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>
              <strong>Guide Ratio:</strong> 1 Guide per 6 Trekkers
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>
              <strong>Atmospheric Oxygen:</strong> ~60-65% at summit altitude
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>
              <strong>Mobile Connectivity:</strong> BSNL active up to Base Village
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
