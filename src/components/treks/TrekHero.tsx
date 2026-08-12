import React from "react";
import Image from "next/image";
import { Trek } from "@/data/treks";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  getHeroPreloadProps,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";
import { MapPin, Mountain, Star } from "lucide-react";

export interface TrekHeroProps {
  trek: Trek;
}

export const TrekHero: React.FC<TrekHeroProps> = ({ trek }) => {
  const heroImageProps = getHeroPreloadProps(
    trek.heroImage.category,
    trek.heroImage.filename
  );

  return (
    <section className="relative min-h-[50vh] lg:min-h-[60vh] flex items-end overflow-hidden bg-[#0B1F33] pb-12 pt-28">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-70">
        <Image
          {...heroImageProps}
          alt={generateAltText(trek.title, trek.category)}
          fill
          className="object-cover object-center z-0"
        />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0B1F33] via-[#0B1F33]/70 to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0B1F33]/90 via-[#0B1F33]/40 to-transparent" />

      <Container width="2xl" className="relative z-10 space-y-6">
        {/* Breadcrumbs */}
        <Breadcrumbs
          inverted
          items={[
            { label: "Featured Treks", href: "/treks" },
            { label: trek.title },
          ]}
        />

        <div className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="accent" size="sm" icon={<Mountain className="w-3.5 h-3.5" />}>
              {trek.category}
            </Badge>

            <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-white/10 text-stone-200 text-xs font-medium border border-white/20 backdrop-blur-md">
              <MapPin className="w-3.5 h-3.5 text-[#1E5F74]" />
              <span>{trek.location}, {trek.region}</span>
            </span>

            <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-black/50 text-stone-200 text-xs font-medium border border-white/10 backdrop-blur-md">
              <Star className="w-3.5 h-3.5 text-[#D9A441] fill-[#D9A441]" />
              <span className="font-bold text-white">{trek.rating}</span>
              <span className="text-stone-400">({trek.reviewCount} Reviews)</span>
            </span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            {trek.title}
          </h1>

          <p className="text-base sm:text-lg text-stone-300 font-normal leading-relaxed max-w-2xl">
            {trek.subtitle}
          </p>
        </div>
      </Container>
    </section>
  );
};
