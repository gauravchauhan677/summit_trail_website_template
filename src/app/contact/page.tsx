import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: `Contact Us & Expedition Desk | ${siteConfig.company.name}`,
  description: `Get in touch with ${siteConfig.company.name} at our ${siteConfig.company.baseLocation} HQ. Call ${siteConfig.contact.phoneFormatted}, WhatsApp, or send an expedition inquiry.`,
  keywords: [
    "Contact SummitTrail",
    "Uttarkashi Trekking Office",
    "Gangotri Expedition Booking",
    "Trek Inquiry Uttarakhand",
  ],
  openGraph: {
    title: `Contact Us & Expedition Desk | ${siteConfig.company.name}`,
    description: `Connect with native Uttarkashi mountain guides for custom Himalayan treks and expeditions.`,
    url: `${siteConfig.seo.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Connect with Native Guides"
        subtitle="Planning a trek to Gaumukh Tapovan, Kedartal, or Dayara Bugyal? Contact our Uttarkashi HQ desk for custom itineraries and permits."
        eyebrow="Uttarkashi HQ Expedition Desk"
        bgImageSrc="https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1920&auto=format&fit=crop&q=80"
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <Section padding="lg">
        <Container width="2xl">
          <ContactPageClient />
        </Container>
      </Section>
    </>
  );
}
