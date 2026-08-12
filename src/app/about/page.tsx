import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { teamData } from "@/data/team";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/layout/PageHeader";
import { GradientDivider } from "@/components/ui/GradientDivider";
import { AnimatedGrid } from "@/components/ui/AnimatedGrid";
import {
  getOptimizedImagePath,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";
import {
  Mountain,
  ShieldCheck,
  Award,
  Heart,
  Calendar,
  CheckCircle2,
  Users,
  Compass,
} from "lucide-react";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.company.name}`,
  description: `Learn about ${siteConfig.company.name}, Uttarkashi's premier native Himalayan guide service founded in ${siteConfig.company.establishedYear}. Safety protocols, certified leaders, and Leave No Trace pledge.`,
  keywords: [
    "About SummitTrail",
    "Uttarkashi Trekking Company",
    "Native Himalayan Guides",
    "Gangotri Mountain Leaders",
    "High Altitude Safety",
  ],
  openGraph: {
    title: `About Us | ${siteConfig.company.name}`,
    description: siteConfig.company.description,
    url: `${siteConfig.seo.siteUrl}/about`,
  },
};

const milestones = [
  {
    year: "2014",
    title: "Founding in Uttarkashi",
    description: "Established by native mountaineers in Uttarkashi with 2 high-altitude routes in the Gangotri sanctuary.",
  },
  {
    year: "2017",
    title: "100% Medical Safety Protocol",
    description: "Introduced mandatory pulse-oximetry checks and portable oxygen backup on all high pass treks.",
  },
  {
    year: "2020",
    title: "Zero Plastic Sanctuary Pledge",
    description: "Pioneered Leave No Trace plastic waste management across Gangotri National Park.",
  },
  {
    year: "2024",
    title: "10,000+ Trekkers Milestone",
    description: "Celebrated over 10,000 safe trekker summits with 100% safety track record.",
  },
  {
    year: "2026",
    title: "SummitTrail Digital Template",
    description: "Built high-performance reusable digital architecture empowering Garhwal adventure operators.",
  },
];

export default function AboutPage() {
  const heroImage = getOptimizedImagePath("hero", "himalayan-summit", 1920, "webp");

  return (
    <>
      {/* 1. Header Banner */}
      <PageHeader
        title={`Born in the Shadows of The Gangotri Peaks`}
        subtitle={siteConfig.company.description}
        eyebrow={`Est. ${siteConfig.company.establishedYear} • ${siteConfig.company.baseLocation} HQ`}
        bgImageSrc="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&auto=format&fit=crop&q=80"
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* 2. Company Story & Heritage */}
      <Section padding="lg">
        <Container width="2xl" className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story Text (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <Heading eyebrow="Our Heritage" size="xl">
                Deep Roots in the Garhwal Wilderness
              </Heading>

              <div className="space-y-4 text-base text-[var(--muted-current)] leading-relaxed">
                <p>
                  Founded in {siteConfig.company.establishedYear} in {siteConfig.company.baseLocation}, <strong className="text-[var(--fg-current)]">{siteConfig.company.name}</strong> was created to bridge the gap between world-class high-altitude safety standards and the authentic warmth of native Himalayan hospitality.
                </p>
                <p>
                  Our mountain leaders are born and raised in the valleys of Gangotri, Harsil, and Raithal. Having navigated these trails since childhood and trained at the prestigious Nehru Institute of Mountaineering (NIM) Uttarkashi, our team understands the terrain, micro-climates, and cultural heritage like no one else.
                </p>
                <p>
                  Whether leading a first-timer through the rolling snow fields of Dayara Bugyal or fixing ice ropes over the crevasses of Auden’s Col, our commitment remains absolute: unyielding safety, environmental protection, and unforgettable mountain memories.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 font-heading font-bold text-sm">
                <div className="p-4 rounded-xl bg-stone-100 dark:bg-stone-800/60 flex items-center space-x-3">
                  <Award className="w-5 h-5 text-[#D9A441]" />
                  <span>100% Licensed Guides</span>
                </div>
                <div className="p-4 rounded-xl bg-stone-100 dark:bg-stone-800/60 flex items-center space-x-3">
                  <ShieldCheck className="w-5 h-5 text-[#1E5F74]" />
                  <span>Zero Safety Breaches</span>
                </div>
              </div>
            </div>

            {/* Story Image Frame (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-[420px] rounded-3xl overflow-hidden glass-card border border-stone-200 dark:border-stone-800 shadow-2xl">
                <Image
                  src={heroImage}
                  alt={generateAltText("about-story", "company")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={HIMALAYAN_BLUR_DATA_URL}
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <GradientDivider variant="himalayan" width="full" />

          {/* 3. Core Pillars (Safety, Local Expertise, Sustainability) */}
          <div className="space-y-8">
            <Heading eyebrow="Our Core Philosophy" align="center" size="lg">
              The Three Pillars of SummitTrail
            </Heading>

            <AnimatedGrid cols={3} gap="lg">
              <div className="p-8 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#0B1F33] text-[#D9A441] flex items-center justify-center font-bold shadow-md">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl">Native Uttarkashi Expertise</h3>
                <p className="text-sm text-[var(--muted-current)] leading-relaxed">
                  Every expedition is led by native mountain guides born in Garhwal with deep terrain intuition and weather reading capabilities.
                </p>
              </div>

              <div className="p-8 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#1E5F74] text-white flex items-center justify-center font-bold shadow-md">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl">High Altitude Medical Safety</h3>
                <p className="text-sm text-[var(--muted-current)] leading-relaxed">
                  Twice-daily pulse oximetry, portable oxygen cylinders, Wilderness First Responders, and direct NIM evacuation protocols.
                </p>
              </div>

              <div className="p-8 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-900/60 text-emerald-300 flex items-center justify-center font-bold shadow-md">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl">Leave No Trace Stewardship</h3>
                <p className="text-sm text-[var(--muted-current)] leading-relaxed">
                  We pack out all non-biodegradable waste, boycott single-use plastics, and reinvest in high-altitude mountain village communities.
                </p>
              </div>
            </AnimatedGrid>
          </div>

          <GradientDivider variant="subtle" width="full" />

          {/* 4. Journey Milestone Timeline */}
          <div className="space-y-8">
            <Heading eyebrow="Our Growth Journey" size="lg">
              Milestones Over The Years
            </Heading>

            <div className="relative pl-6 space-y-8 border-l-2 border-[#D9A441]">
              {milestones.map((m, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[31px] top-1.5 w-5 h-5 rounded-full bg-[#0B1F33] border-2 border-[#D9A441] flex items-center justify-center text-[10px] font-bold text-[#D9A441]">
                    ✓
                  </div>
                  <div className="p-6 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-2">
                    <div className="flex items-center space-x-3">
                      <span className="font-heading font-black text-lg text-[#D9A441]">
                        {m.year}
                      </span>
                      <span className="font-heading font-bold text-lg text-[var(--fg-current)]">
                        {m.title}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--muted-current)]">
                      {m.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <GradientDivider variant="subtle" width="full" />

          {/* 5. Native Guide Team Grid */}
          <div className="space-y-8">
            <Heading eyebrow="The Mountain Masters" align="center" size="lg">
              Meet Our Native Guide Team
            </Heading>

            <AnimatedGrid cols={4} gap="lg">
              {teamData.map((member) => (
                <div
                  key={member.id}
                  className="p-6 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-4 text-center flex flex-col items-center hover:shadow-himalayan transition-all"
                >
                  <div className="w-16 h-16 rounded-full bg-[#0B1F33] text-[#D9A441] flex items-center justify-center font-heading font-black text-xl border-2 border-[#D9A441]/40 shadow-md">
                    {member.initials}
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-heading font-bold text-lg text-[var(--fg-current)]">
                      {member.name}
                    </h4>
                    <p className="text-xs font-semibold text-[#1E5F74] dark:text-[#60A5FA]">
                      {member.role}
                    </p>
                    <span className="text-[11px] text-[var(--muted-current)] block">
                      {member.experienceYears} Years Experience • {member.hometown}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--muted-current)] leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="pt-2 flex flex-wrap justify-center gap-1">
                    {member.certifications.map((cert, cIdx) => (
                      <span
                        key={cIdx}
                        className="text-[10px] bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded-full font-medium text-[var(--fg-current)]"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </AnimatedGrid>
          </div>

          <GradientDivider variant="subtle" width="full" />

          {/* 6. Certifications & Affiliations Bar */}
          <div className="p-8 rounded-3xl bg-[#0B1F33] text-white space-y-6 text-center border border-white/10">
            <h3 className="font-heading font-bold text-xl text-white">
              Official Certifications & Sanctuary Accreditations
            </h3>

            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-stone-300 font-semibold">
              <span className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-[#D9A441]" />
                <span>Uttarakhand Tourism Development Board</span>
              </span>
              <span className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-[#1E5F74]" />
                <span>Nehru Institute of Mountaineering (NIM) Certified</span>
              </span>
              <span className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Gangotri National Park Registered Operator</span>
              </span>
              <span className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-[#D9A441]" />
                <span>Indian Mountaineering Foundation (IMF) Member</span>
              </span>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
