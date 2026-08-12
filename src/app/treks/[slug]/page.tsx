import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { treksData } from "@/data/treks";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { TrekCard } from "@/components/ui/TrekCard";
import { TrekHero } from "@/components/treks/TrekHero";
import { TrekStats } from "@/components/treks/TrekStats";
import { TrekOverview } from "@/components/treks/TrekOverview";
import { TrekHighlights } from "@/components/treks/TrekHighlights";
import { ItineraryTimeline } from "@/components/treks/ItineraryTimeline";
import { IncludesGrid } from "@/components/treks/IncludesGrid";
import { ExcludesGrid } from "@/components/treks/ExcludesGrid";
import { PackingChecklist } from "@/components/treks/PackingChecklist";
import { FAQAccordion } from "@/components/treks/FAQAccordion";
import { GalleryGrid } from "@/components/treks/GalleryGrid";
import { StickyBookingCard } from "@/components/treks/StickyBookingCard";
import { GradientDivider } from "@/components/ui/GradientDivider";

interface TrekDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * Static Generation: Pre-render all trek pages statically at build time
 */
export async function generateStaticParams() {
  return treksData.map((trek) => ({
    slug: trek.slug,
  }));
}

/**
 * Dynamic SEO Metadata Generator
 */
export async function generateMetadata({
  params,
}: TrekDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const trek = treksData.find((t) => t.slug === slug);

  if (!trek) {
    return {
      title: "Trek Not Found | SummitTrail",
      description: "The requested Himalayan trek could not be found.",
    };
  }

  const pageTitle = `${trek.seo.title}`;
  const pageDescription = trek.seo.description;
  const canonicalUrl = `${siteConfig.seo.siteUrl}/treks/${trek.slug}`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: trek.seo.keywords,
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      type: "website",
      siteName: siteConfig.company.name,
      images: [
        {
          url: `/images/${trek.heroImage.category}/${trek.heroImage.filename}-1280.webp`,
          width: 1200,
          height: 630,
          alt: trek.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [`/images/${trek.heroImage.category}/${trek.heroImage.filename}-1280.webp`],
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function TrekDetailPage({ params }: TrekDetailPageProps) {
  const { slug } = await params;
  const trek = treksData.find((t) => t.slug === slug);

  if (!trek) {
    notFound();
  }

  // Related Treks
  const relatedTreks = treksData
    .filter((t) => trek.relatedSlugs?.includes(t.slug) || (t.id !== trek.id && t.category === trek.category))
    .slice(0, 3);

  // Schema.org FAQ Structured Data (JSON-LD)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: trek.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  // Schema.org TouristTrip Structured Data
  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trek.title,
    description: trek.shortDescription,
    touristType: trek.category,
    offers: {
      "@type": "Offer",
      price: trek.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      validFrom: "2026-01-01",
    },
    itinerary: trek.itinerary.map((day) => ({
      "@type": "ItemList",
      name: `Day ${day.day}: ${day.title}`,
      description: day.description,
    })),
  };

  return (
    <article className="min-h-screen bg-[var(--bg-current)]">
      {/* Inject JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tripSchema) }}
      />

      {/* 1. Hero Header */}
      <TrekHero trek={trek} />

      {/* 2. Key Specs Bar */}
      <TrekStats trek={trek} />

      {/* 3. 2-Column Main Content & Sticky Booking Card */}
      <Section padding="lg">
        <Container width="2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Detail Modules (Spans 8 cols) */}
            <div className="lg:col-span-8 space-y-12">
              <TrekOverview trek={trek} />
              <GradientDivider variant="subtle" width="full" className="my-0" />

              <TrekHighlights trek={trek} />
              <GradientDivider variant="subtle" width="full" className="my-0" />

              <ItineraryTimeline trek={trek} />
              <GradientDivider variant="subtle" width="full" className="my-0" />

              <IncludesGrid trek={trek} />
              <ExcludesGrid trek={trek} />
              <GradientDivider variant="subtle" width="full" className="my-0" />

              <PackingChecklist trek={trek} />
              <GradientDivider variant="subtle" width="full" className="my-0" />

              <GalleryGrid trek={trek} />
              <GradientDivider variant="subtle" width="full" className="my-0" />

              <FAQAccordion trek={trek} />
            </div>

            {/* Right Column: Sticky Booking Sidebar Card (Spans 4 cols) */}
            <div className="lg:col-span-4 w-full">
              <StickyBookingCard trek={trek} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Related Gangotri Treks Section */}
      {relatedTreks.length > 0 && (
        <Section variant="muted" padding="lg" className="border-t border-stone-200 dark:border-stone-800">
          <Container width="2xl" className="space-y-8">
            <Heading eyebrow="Explore More Routes" size="lg">
              Other Popular Gangotri Treks
            </Heading>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTreks.map((relTrek) => (
                <TrekCard key={relTrek.id} trek={relTrek} />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </article>
  );
}
