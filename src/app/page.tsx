import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { FeaturedTreksSection } from "@/components/sections/FeaturedTreksSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { HimalayanExperienceSection } from "@/components/sections/HimalayanExperienceSection";
import { GalleryPreviewSection } from "@/components/sections/GalleryPreviewSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export default function Home() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. High-Contrast Trust Bar */}
      <TrustBar />

      {/* 3. Featured Treks Grid */}
      <FeaturedTreksSection />

      {/* 4. Why Choose Us Feature Cards */}
      <WhyChooseUsSection />

      {/* 5. Editorial Himalayan Storytelling Section */}
      <HimalayanExperienceSection />

      {/* 6. Gallery Preview Masonry Grid */}
      <GalleryPreviewSection />

      {/* 7. Trekker Testimonials */}
      <TestimonialsSection />

      {/* 8. Mountain CTA Banner */}
      <CtaBannerSection />
    </>
  );
}
