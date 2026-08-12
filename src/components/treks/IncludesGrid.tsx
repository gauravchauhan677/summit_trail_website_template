import React from "react";
import { Trek } from "@/data/treks";
import { Heading } from "@/components/ui/Heading";
import { CheckCircle2 } from "lucide-react";

export interface IncludesGridProps {
  trek: Trek;
}

export const IncludesGrid: React.FC<IncludesGridProps> = ({ trek }) => {
  return (
    <section className="space-y-6">
      <Heading eyebrow="Package Coverage" size="md">
        What's Included
      </Heading>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {trek.includes.map((item, index) => (
          <div
            key={index}
            className="flex items-start space-x-3 p-4 rounded-xl bg-emerald-950/10 dark:bg-emerald-950/30 border border-emerald-500/30"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span className="text-sm font-medium text-[var(--fg-current)] leading-snug">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
