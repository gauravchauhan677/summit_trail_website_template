import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { treksData } from "@/data/treks";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { TreksListingClient } from "@/components/treks/TreksListingClient";

export const metadata: Metadata = {
  title: "Featured Gangotri & Himalayan Treks | SummitTrail",
  description:
    "Explore our complete collection of high-altitude Himalayan treks, alpine meadows, and high pass expeditions in the Gangotri & Uttarkashi regions.",
  keywords: [
    "Himalayan Treks",
    "Gangotri Treks List",
    "Uttarkashi Expeditions",
    "Kedartal Trek",
    "Gaumukh Tapovan",
    "Dayara Bugyal",
  ],
  openGraph: {
    title: "Featured Gangotri & Himalayan Treks | SummitTrail",
    description:
      "Explore curated high-altitude Himalayan treks led by native Uttarkashi mountain guides.",
    url: `${siteConfig.seo.siteUrl}/treks`,
  },
};

export default function TreksPage() {
  return (
    <>
      <PageHeader
        title="All Gangotri & Garhwal Trails"
        subtitle="Handcrafted high-altitude expeditions, sacred glacial lakes, and sweeping alpine meadows curated by Uttarkashi's native mountain guides."
        eyebrow="Gangotri Sanctuary & Garhwal Region"
        bgImageSrc="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&auto=format&fit=crop&q=80"
        breadcrumbs={[{ label: "Featured Treks" }]}
      />

      <Section padding="lg">
        <Container width="2xl">
          <TreksListingClient treks={treksData} />
        </Container>
      </Section>
    </>
  );
}
