import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  getOptimizedImagePath,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";
import { Compass, Mountain, Quote, ShieldCheck, Heart } from "lucide-react";

export const HimalayanExperienceSection: React.FC = () => {
  const imagePath = getOptimizedImagePath("hero", "himalayan-summit", 1280, "webp");

  return (
    <Section id="about" variant="dark" padding="xl" className="relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#1E5F74]/20 rounded-full blur-3xl pointer-events-none" />

      <Container width="2xl" className="relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Editorial Photo Frame (Spans 6 cols) */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[480px] sm:h-[560px] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
              <Image
                src={imagePath}
                alt={generateAltText("himalayan-sanctuary", "experience")}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out z-0"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33] via-transparent to-transparent opacity-80" />

              {/* Floating Quote Badge */}
              <div className="absolute bottom-6 inset-x-6 p-6 rounded-2xl glass-card border border-white/20 text-white space-y-2">
                <Quote className="w-6 h-6 text-[#D9A441] opacity-80" />
                <p className="text-sm font-heading font-medium italic text-stone-200">
                  "The Himalayas of Gangotri do not merely challenge your stamina — they quiet the mind and transform your relationship with nature."
                </p>
                <div className="text-xs font-bold text-[#D9A441] uppercase tracking-wider pt-1">
                  — Native Uttarkashi Mountaineers
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High-Impact Editorial Storytelling (Spans 6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            <Badge variant="accent" icon={<Mountain className="w-4 h-4" />}>
              The Gangotri Sanctuary Legacy
            </Badge>

            <Heading as="h2" size="xl" inverted>
              Authentic High-Altitude Journeys Led by Native Masters
            </Heading>

            <div className="space-y-4 text-stone-300 text-base leading-relaxed font-normal">
              <p>
                Operating out of our base in <strong className="text-white font-semibold">{siteConfig.company.baseLocation}</strong>, {siteConfig.company.name} was founded with a singular conviction: to share the sacred wilderness of the Garhwal Himalayas with absolute safety, deep environmental reverence, and authentic local hospitality.
              </p>
              <p>
                From the turquoise glacial basin of <strong className="text-[#D9A441] font-semibold">Kedartal</strong> beneath Thalay Sagar to the sacred meadows of <strong className="text-[#D9A441] font-semibold">Tapovan</strong> facing Mount Shivling, our guides grew up on these trails. We combine generations of mountain intuition with certified wilderness safety protocols.
              </p>
            </div>

            {/* Spec Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 text-[#D9A441]">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="font-heading font-bold text-sm text-white">0% Safety Compromise</span>
                </div>
                <p className="text-xs text-stone-400">
                  Oxygen canisters, hyperbaric bags & Wilderness First Responders.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 text-[#1E5F74]">
                  <Heart className="w-5 h-5 text-emerald-400" />
                  <span className="font-heading font-bold text-sm text-white">Eco Stewardship</span>
                </div>
                <p className="text-xs text-stone-400">
                  Strict zero-waste policy preserving Gangotri National Park.
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 flex flex-wrap gap-4">
              <Button
                href={siteConfig.hero.ctaSecondary.href}
                variant="accent"
                size="md"
                leftIcon={<Compass className="w-4 h-4" />}
              >
                Plan Custom Expedition
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};
