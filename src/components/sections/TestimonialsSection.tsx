"use client";

import React from "react";
import { testimonialsData } from "@/data/testimonials";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { AnimatedGrid } from "@/components/ui/AnimatedGrid";
import { Star, Quote, MapPin } from "lucide-react";

export const TestimonialsSection: React.FC = () => {
  return (
    <Section id="testimonials" variant="muted" padding="lg">
      <Container width="2xl" className="space-y-12">
        <Heading
          eyebrow="Trekker Voices"
          subtitle="Real stories and verified experiences from adventurers who walked the Gangotri sanctuary with us."
          align="center"
        >
          Trusted by Himalayan Adventurers
        </Heading>

        <AnimatedGrid cols={2} gap="lg">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-6 flex flex-col justify-between hover:shadow-himalayan-lg transition-all duration-300 group"
            >
              <div className="space-y-4">
                {/* Header: Rating & Trek Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-[#D9A441] fill-[#D9A441]"
                      />
                    ))}
                  </div>

                  <Badge variant="secondary" size="sm">
                    {item.trekTaken}
                  </Badge>
                </div>

                {/* Review Body */}
                <div className="relative">
                  <Quote className="w-8 h-8 text-[#D9A441]/20 absolute -top-3 -left-2 pointer-events-none" />
                  <p className="text-sm sm:text-base text-[var(--fg-current)] leading-relaxed italic relative z-10 pl-4">
                    "{item.content}"
                  </p>
                </div>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-stone-200/60 dark:border-stone-800 flex items-center space-x-4">
                <div className="w-11 h-11 rounded-full bg-[#0B1F33] text-[#D9A441] flex items-center justify-center font-heading font-extrabold text-sm border border-[#D9A441]/30">
                  {item.avatarInitials}
                </div>

                <div>
                  <div className="font-heading font-bold text-base text-[var(--fg-current)]">
                    {item.name}
                  </div>
                  <div className="text-xs text-[var(--muted-current)] flex items-center space-x-2">
                    <span>{item.role}</span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-[#1E5F74]" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </AnimatedGrid>
      </Container>
    </Section>
  );
};
