import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs, BreadcrumbItem } from "@/components/ui/Breadcrumbs";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  bgImageSrc: string;
  breadcrumbs: BreadcrumbItem[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  eyebrow,
  bgImageSrc,
  breadcrumbs,
}) => {
  return (
    <section className="relative min-h-[42vh] sm:min-h-[50vh] flex items-end overflow-hidden bg-[#0B1F33] pt-28 pb-14">
      {/* Background Mountain Photo */}
      <div className="absolute inset-0 z-0 opacity-85">
        <Image
          src={bgImageSrc}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center z-0"
        />
      </div>

      {/* Selective Dark Gradient Overlays for High Photo Clarity + Text Readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0B1F33] via-[#0B1F33]/40 to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0B1F33]/75 via-[#0B1F33]/30 to-transparent" />

      {/* Content Container */}
      <Container width="2xl" className="relative z-10 space-y-4">
        <Breadcrumbs inverted items={breadcrumbs} />

        {eyebrow && (
          <div className="text-xs font-bold uppercase tracking-widest text-[#D9A441] pt-1">
            {eyebrow}
          </div>
        )}

        <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight drop-shadow-md">
          {title}
        </h1>

        {subtitle && (
          <p className="text-stone-200 text-base sm:text-lg max-w-2xl font-normal leading-relaxed drop-shadow-sm">
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
};
