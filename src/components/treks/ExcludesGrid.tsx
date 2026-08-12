import React from "react";
import { Trek } from "@/data/treks";
import { Heading } from "@/components/ui/Heading";
import { XCircle } from "lucide-react";

export interface ExcludesGridProps {
  trek: Trek;
}

export const ExcludesGrid: React.FC<ExcludesGridProps> = ({ trek }) => {
  return (
    <section className="space-y-6">
      <Heading eyebrow="Important Notes" size="md">
        What's Excluded
      </Heading>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {trek.excludes.map((item, index) => (
          <div
            key={index}
            className="flex items-start space-x-3 p-4 rounded-xl bg-stone-100 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800"
          >
            <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <span className="text-sm font-medium text-[var(--muted-current)] leading-snug">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
