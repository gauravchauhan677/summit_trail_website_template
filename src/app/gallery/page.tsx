import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { galleryFullData } from "@/data/gallery-full";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { GalleryPageClient } from "@/components/gallery/GalleryPageClient";

export const metadata: Metadata = {
  title: `Himalayan Photo Gallery | ${siteConfig.company.name}`,
  description:
    "Explore high-resolution photography of Mount Shivling, Kedartal glacial lake, Gaumukh glacier, and high alpine passes in the Gangotri sanctuary.",
  keywords: [
    "Himalayan Trekking Photos",
    "Gangotri Sanctuary Gallery",
    "Kedartal Lake Photos",
    "Mt Shivling Tapovan Pictures",
    "Uttarkashi Trekking Gallery",
  ],
  openGraph: {
    title: `Himalayan Photo Gallery | ${siteConfig.company.name}`,
    description: "Visual journeys through the high Garhwal Himalayas.",
    url: `${siteConfig.seo.siteUrl}/gallery`,
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="Captured Himalayan Solitude"
        subtitle="High-altitude photography from Gangotri National Park, high passes, and pristine glacial sanctuaries."
        eyebrow="Sanctuary Visual Archive"
        bgImageSrc="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&auto=format&fit=crop&q=80"
        breadcrumbs={[{ label: "Photo Gallery" }]}
      />

      <Section padding="lg">
        <Container width="2xl">
          <GalleryPageClient photos={galleryFullData} />
        </Container>
      </Section>
    </>
  );
}
