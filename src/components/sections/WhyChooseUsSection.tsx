import React from "react";
import { featuresData } from "@/data/features";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { AnimatedGrid } from "@/components/ui/AnimatedGrid";
import {
  ShieldCheck,
  Compass,
  Users,
  Leaf,
  Award,
  Zap,
} from "lucide-react";

const iconMap = {
  ShieldCheck,
  Compass,
  Users,
  Leaf,
  Award,
  Zap,
};

export const WhyChooseUsSection: React.FC = () => {
  return (
    <Section id="why-us" variant="muted" padding="lg">
      <Container width="2xl" className="space-y-12">
        <Heading
          eyebrow="The SummitTrail Distinction"
          subtitle="Why discerning trekkers and international expeditions choose our Uttarkashi mountain guide service."
          align="center"
        >
          Uncompromising Himalayan Expertise
        </Heading>

        <AnimatedGrid cols={3} gap="lg">
          {featuresData.map((feature) => {
            const Icon = iconMap[feature.iconName];
            return (
              <div
                key={feature.id}
                className="p-8 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-4 hover:border-[#D9A441]/50 hover:shadow-himalayan-lg transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#0B1F33] text-[#D9A441] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>

                    {feature.badge && (
                      <Badge variant="accent" size="sm">
                        {feature.badge}
                      </Badge>
                    )}
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-xl text-[var(--fg-current)] group-hover:text-[#1E5F74] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#1E5F74] dark:text-[#60A5FA] mt-1">
                      {feature.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[var(--muted-current)] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </AnimatedGrid>
      </Container>
    </Section>
  );
};
