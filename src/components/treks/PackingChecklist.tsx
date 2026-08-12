"use client";

import React, { useState } from "react";
import { Trek } from "@/data/treks";
import { Heading } from "@/components/ui/Heading";
import { CheckSquare, Square, Shirt, Footprints, ShieldAlert } from "lucide-react";

export interface PackingChecklistProps {
  trek: Trek;
}

export const PackingChecklist: React.FC<PackingChecklistProps> = ({ trek }) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleCheck = (itemKey: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [itemKey]: !prev[itemKey],
    }));
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <Heading eyebrow="Gear Guide" size="lg">
          Essential Packing Checklist
        </Heading>
        <span className="text-xs text-[var(--muted-current)] font-medium hidden sm:inline">
          Interactive Packing List (Click items as you pack)
        </span>
      </div>

      <div className="space-y-6">
        {trek.packingList.map((categoryGroup, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-4"
          >
            <h4 className="font-heading font-bold text-base text-[#1E5F74] dark:text-[#60A5FA] flex items-center space-x-2">
              <Shirt className="w-4 h-4 text-[#D9A441]" />
              <span>{categoryGroup.category}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {categoryGroup.items.map((item, itemIdx) => {
                const itemKey = `${categoryGroup.category}-${itemIdx}`;
                const isChecked = !!checkedItems[itemKey];

                return (
                  <button
                    key={itemIdx}
                    onClick={() => toggleCheck(itemKey)}
                    className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800/60 transition-colors text-left cursor-pointer"
                  >
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : (
                      <Square className="w-5 h-5 text-stone-400 shrink-0" />
                    )}
                    <span
                      className={`text-sm ${
                        isChecked
                          ? "line-through text-stone-400 font-normal"
                          : "text-[var(--fg-current)] font-medium"
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
