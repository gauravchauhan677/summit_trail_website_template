import React from "react";
import { Container } from "@/components/ui/Container";
import { Award, Users, Compass, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";

const trustItems = [
  {
    icon: Award,
    value: `${new Date().getFullYear() - siteConfig.company.establishedYear}+ Years`,
    label: "Himalayan Experience",
    sublabel: "Est. 2014 in Uttarkashi",
  },
  {
    icon: Users,
    value: "10,000+",
    label: "Safe Trekkers",
    sublabel: "Across Gangotri & Garhwal",
  },
  {
    icon: Compass,
    value: "100% Native",
    label: "Garhwal Guides",
    sublabel: "Certified Mountain Leaders",
  },
  {
    icon: ShieldAlert,
    value: "24/7 Safety",
    label: "Medical & Oxygen Desk",
    sublabel: "High Altitude Rescue Prepared",
  },
];

export const TrustBar: React.FC = () => {
  return (
    <section id="trust-bar" className="bg-[#0B1F33] py-10 border-y border-white/10 relative z-20 shadow-xl">
      <Container width="2xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1E5F74]/30 text-[#D9A441] flex items-center justify-center shrink-0 border border-[#D9A441]/30 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>

                <div>
                  <div className="font-heading font-black text-xl sm:text-2xl text-white tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-xs font-bold text-[#D9A441] tracking-wide uppercase">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-stone-400">
                    {item.sublabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
