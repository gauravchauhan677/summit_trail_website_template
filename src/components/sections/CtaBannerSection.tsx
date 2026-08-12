import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  getOptimizedImagePath,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";
import { Mountain, Phone, MessageSquare, Compass, ShieldCheck } from "lucide-react";

export const CtaBannerSection: React.FC = () => {
  const imagePath = getOptimizedImagePath("hero", "himalayan-summit", 1920, "webp");

  return (
    <Section id="contact" variant="primary" padding="xl" className="relative overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
        <Image
          src={imagePath}
          alt={generateAltText("himalayan-summit", "cta")}
          fill
          sizes="100vw"
          loading="lazy"
          placeholder="blur"
          blurDataURL={HIMALAYAN_BLUR_DATA_URL}
          className="object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0B1F33] via-[#0B1F33]/80 to-[#0B1F33]/90" />

      <Container width="xl" className="relative z-10 text-center space-y-8">
        <Badge
          variant="accent"
          size="lg"
          icon={<Mountain className="w-4 h-4" />}
          className="bg-black/40 backdrop-blur-md"
        >
          Uttarkashi & Gangotri Expedition Headquarters
        </Badge>

        <Heading as="h2" size="2xl" align="center" inverted>
          Ready to Experience Supreme <br />
          <span className="text-gradient-gold">Himalayan Wilderness?</span>
        </Heading>

        <p className="text-lg sm:text-xl text-stone-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Talk directly with our native Uttarkashi mountain leaders to customize your itinerary, check permit availability, or discuss group customization.
        </p>

        {/* Action Buttons Grid */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button
            href={`https://wa.me/${siteConfig.contact.whatsapp.replace("+", "")}`}
            external
            variant="accent"
            size="lg"
            leftIcon={<MessageSquare className="w-5 h-5 text-[#0B1F33]" />}
            className="shadow-gold-glow px-8 py-4 text-base"
          >
            Chat on WhatsApp
          </Button>

          <Button
            href={`tel:${siteConfig.contact.phone}`}
            variant="outline"
            size="lg"
            leftIcon={<Phone className="w-5 h-5 text-[#D9A441]" />}
            className="border-white/30 text-white hover:bg-white hover:text-[#0B1F33] px-8 py-4 text-base"
          >
            Call {siteConfig.contact.phoneFormatted}
          </Button>

          <Button
            href="#treks"
            variant="glass"
            size="lg"
            leftIcon={<Compass className="w-5 h-5 text-[#1E5F74]" />}
            className="px-8 py-4 text-base"
          >
            Explore Routes
          </Button>
        </div>

        {/* Bottom Trust Line */}
        <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-stone-400">
          <span className="flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-[#D9A441]" />
            <span>Instant Permit & Medical Guidance</span>
          </span>
          <span>•</span>
          <span>Zero Booking Fees</span>
          <span>•</span>
          <span>100% Refund Buffer Policy</span>
        </div>
      </Container>
    </Section>
  );
};
