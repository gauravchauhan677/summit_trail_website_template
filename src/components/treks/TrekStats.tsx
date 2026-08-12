import React from "react";
import { Trek } from "@/data/treks";
import { Container } from "@/components/ui/Container";
import { Clock, Mountain, Calendar, MapPin, Gauge } from "lucide-react";

export interface TrekStatsProps {
  trek: Trek;
}

export const TrekStats: React.FC<TrekStatsProps> = ({ trek }) => {
  const stats = [
    {
      icon: Clock,
      label: "Duration",
      value: trek.duration,
    },
    {
      icon: Mountain,
      label: "Max Altitude",
      value: `${trek.maxAltitude} (${trek.maxAltitudeFt})`,
    },
    {
      icon: Gauge,
      label: "Difficulty",
      value: trek.difficulty,
    },
    {
      icon: Calendar,
      label: "Best Season",
      value: trek.bestSeason,
    },
    {
      icon: MapPin,
      label: "Starting Base",
      value: trek.startingPoint,
    },
  ];

  return (
    <div className="bg-[#0B1F33] border-b border-white/10 text-white py-6">
      <Container width="2xl">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/10"
              >
                <div className="w-9 h-9 rounded-lg bg-[#1E5F74]/30 text-[#D9A441] flex items-center justify-center shrink-0 border border-[#D9A441]/30">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <div className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">
                    {stat.label}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white truncate">
                    {stat.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
};
