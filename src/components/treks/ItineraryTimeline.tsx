"use client";

import React, { useState } from "react";
import { Trek, ItineraryDay } from "@/data/treks";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Mountain, MapPin, Utensils, Home, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface ItineraryTimelineProps {
  trek: Trek;
}

export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({ trek }) => {
  const [openDays, setOpenDays] = useState<number[]>([1]); // First day open by default

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const toggleAll = () => {
    if (openDays.length === trek.itinerary.length) {
      setOpenDays([]);
    } else {
      setOpenDays(trek.itinerary.map((d) => d.day));
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <Heading eyebrow="Day by Day Schedule" size="lg">
          Detailed Itinerary
        </Heading>

        <button
          onClick={toggleAll}
          className="text-xs font-heading font-semibold text-[#1E5F74] dark:text-[#60A5FA] hover:underline cursor-pointer"
        >
          {openDays.length === trek.itinerary.length ? "Collapse All" : "Expand All"}
        </button>
      </div>

      <div className="relative pl-6 space-y-6 border-l-2 border-[#1E5F74]/30">
        {trek.itinerary.map((day) => {
          const isOpen = openDays.includes(day.day);

          return (
            <div key={day.day} className="relative group">
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] top-4 w-5 h-5 rounded-full bg-[#0B1F33] border-2 border-[#D9A441] flex items-center justify-center text-[10px] font-bold text-[#D9A441]">
                {day.day}
              </div>

              {/* Accordion Card */}
              <div className="rounded-2xl glass-card border border-stone-200 dark:border-stone-800 overflow-hidden transition-all">
                <button
                  onClick={() => toggleDay(day.day)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-100/50 dark:hover:bg-stone-800/40 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="accent" size="sm">
                        Day {day.day}
                      </Badge>
                      <span className="text-xs font-semibold text-[#1E5F74] dark:text-[#60A5FA]">
                        {day.altitude}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-lg text-[var(--fg-current)]">
                      {day.title}
                    </h3>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="p-1 rounded-lg bg-stone-200/60 dark:bg-stone-800 text-[var(--fg-current)] shrink-0"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 pt-2 border-t border-stone-200/50 dark:border-stone-800/50 space-y-4 text-sm text-[var(--muted-current)]">
                        <p className="leading-relaxed text-[var(--fg-current)]">
                          {day.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2 font-medium">
                          <div className="flex items-center space-x-2 bg-stone-100 dark:bg-stone-800/60 p-2.5 rounded-xl">
                            <MapPin className="w-4 h-4 text-[#D9A441] shrink-0" />
                            <span>
                              <strong>Distance:</strong> {day.distance}
                            </span>
                          </div>

                          <div className="flex items-center space-x-2 bg-stone-100 dark:bg-stone-800/60 p-2.5 rounded-xl">
                            <Home className="w-4 h-4 text-[#1E5F74] shrink-0" />
                            <span>
                              <strong>Stay:</strong> {day.stayType}
                            </span>
                          </div>

                          <div className="flex items-center space-x-2 bg-stone-100 dark:bg-stone-800/60 p-2.5 rounded-xl">
                            <Utensils className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>
                              <strong>Meals:</strong> {day.mealPlan}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
