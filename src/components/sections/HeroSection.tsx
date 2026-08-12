"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  getHeroPreloadProps,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";
import { Compass, Mountain, ChevronDown, ShieldCheck } from "lucide-react";

export const HeroSection: React.FC = () => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, 180]);
  const opacityFade = useTransform(scrollY, [0, 400], [1, 0]);

  const heroImageProps = getHeroPreloadProps("hero", "himalayan-summit");

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#0B1F33]">
      {/* Background Parallax Image */}
      <motion.div
        style={{ y: yParallax }}
        className="absolute inset-0 z-0 opacity-75 scale-105"
      >
        <Image
          {...heroImageProps}
          alt={generateAltText("himalayan-summit", "hero")}
          fill
          className="object-cover object-center z-0"
        />
      </motion.div>

      {/* Editorial Gradient Overlays */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0B1F33] via-[#0B1F33]/60 to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0B1F33]/80 via-transparent to-[#0B1F33]/80" />

      {/* Decorative Radial Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1E5F74]/25 rounded-full blur-3xl pointer-events-none z-0" />

      <Container width="2xl" className="relative z-10 py-20 lg:py-32">
        <motion.div style={{ opacity: opacityFade }} className="max-w-4xl mx-auto text-center space-y-8">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block"
          >
            <Badge
              variant="accent"
              size="lg"
              icon={<Mountain className="w-4 h-4 text-[#D9A441]" />}
              className="bg-black/50 backdrop-blur-md border-[#D9A441]/40 shadow-lg"
            >
              {siteConfig.hero.eyebrow}
            </Badge>
          </motion.div>

          {/* Main Title Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <Heading as="h1" size="hero" align="center" inverted>
              {siteConfig.hero.title}{" "}
              <span className="text-gradient-gold block mt-1">
                {siteConfig.hero.titleHighlight}
              </span>
            </Heading>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg sm:text-xl lg:text-2xl text-stone-200 font-normal leading-relaxed max-w-3xl mx-auto"
          >
            {siteConfig.hero.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button
              href={siteConfig.hero.ctaPrimary.href}
              variant="accent"
              size="lg"
              leftIcon={<Compass className="w-5 h-5" />}
              className="shadow-gold-glow text-base px-8 py-4"
            >
              {siteConfig.hero.ctaPrimary.label}
            </Button>

            <Button
              href={siteConfig.hero.ctaSecondary.href}
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white hover:text-[#0B1F33] text-base px-8 py-4"
            >
              {siteConfig.hero.ctaSecondary.label}
            </Button>
          </motion.div>

          {/* Safety & Trust Mini Badge Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="pt-6 flex items-center justify-center space-x-6 text-xs text-stone-300 font-medium"
          >
            <span className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-[#D9A441]" />
              <span>Certified Mountain Guides</span>
            </span>
            <span className="text-stone-600">•</span>
            <span className="flex items-center space-x-2">
              <Mountain className="w-4 h-4 text-[#1E5F74]" />
              <span>Based in Uttarkashi HQ</span>
            </span>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll Down Bounce Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 cursor-pointer"
        onClick={() => {
          const trustBar = document.getElementById("trust-bar");
          if (trustBar) {
            trustBar.scrollIntoView({ behavior: "smooth" });
          }
        }}
      >
        <span className="text-[11px] font-semibold tracking-widest uppercase text-stone-400">
          Explore Trails
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="p-2 rounded-full bg-white/10 border border-white/20 text-white"
        >
          <ChevronDown className="w-4 h-4 text-[#D9A441]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
