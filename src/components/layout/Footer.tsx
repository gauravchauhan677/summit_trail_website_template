import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { MountainSilhouette } from "@/components/ui/MountainSilhouette";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { GradientDivider } from "@/components/ui/GradientDivider";
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Award,
  HeartHandshake,
} from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#0B1F33] text-stone-300 pt-0 pb-12 border-t border-white/10 overflow-hidden">
      {/* Small Mountain Silhouette Vector Decoration */}
      <div className="relative -top-1 z-10 opacity-90">
        <MountainSilhouette fillColor="#0B1F33" className="-mt-10 sm:-mt-14 lg:-mt-16" />
      </div>

      {/* Background Decorative Mesh Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E5F74]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D9A441]/10 rounded-full blur-3xl pointer-events-none" />

      <Container width="2xl" className="relative z-10 pt-4">
        {/* Newsletter Subscription Row */}
        <div className="pb-12 border-b border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <span className="text-xs font-bold text-[#D9A441] tracking-widest uppercase">
                Himalayan Trail Journal
              </span>
              <h3 className="font-heading font-black text-2xl text-white">
                Subscribe for Permit & Season Updates
              </h3>
              <p className="text-sm text-stone-400">
                Receive direct updates on Gangotri National Park permits, snow clearing dates, and high-altitude trail conditions.
              </p>
            </div>

            <div className="lg:col-span-6">
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* Main Footer Links & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 py-12">
          {/* Column 1: Brand & Bio (Spans 2 cols on desktop) */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#D9A441] text-[#0B1F33] flex items-center justify-center font-black text-xl shadow-md border border-[#D9A441]/30">
                {siteConfig.logo.symbol}
              </div>
              <div>
                <span className="font-heading font-black text-xl text-white block">
                  {siteConfig.company.name}
                </span>
                <span className="text-xs text-[#D9A441] font-semibold tracking-wider uppercase">
                  {siteConfig.company.tagline}
                </span>
              </div>
            </div>

            <p className="text-sm text-stone-400 leading-relaxed max-w-md">
              {siteConfig.company.description}
            </p>

            {/* Certifications / Trust Badges */}
            <div className="pt-2 flex flex-wrap gap-3 text-xs text-stone-300">
              <span className="inline-flex items-center space-x-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-[#D9A441]" />
                <span>100% Safety Certified</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <Award className="w-4 h-4 text-[#1E5F74]" />
                <span>Licensed Mountain Guides</span>
              </span>
            </div>

            {/* Social Links Row */}
            <div className="pt-2">
              <SocialLinks />
            </div>
          </div>

          {/* Column 2: Nav Column 1 */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-base tracking-wide border-l-2 border-[#D9A441] pl-3">
              {siteConfig.navigation.footerColumn1.title}
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              {siteConfig.navigation.footerColumn1.links.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="hover:text-[#D9A441] transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Nav Column 2 */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-base tracking-wide border-l-2 border-[#1E5F74] pl-3">
              {siteConfig.navigation.footerColumn2.title}
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              {siteConfig.navigation.footerColumn2.links.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="hover:text-[#D9A441] transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info Desk */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-base tracking-wide border-l-2 border-emerald-400 pl-3">
              Uttarkashi HQ Desk
            </h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#D9A441] shrink-0 mt-1" />
                <span>
                  {siteConfig.company.address.street},{" "}
                  {siteConfig.company.address.city},{" "}
                  {siteConfig.company.address.state},{" "}
                  {siteConfig.company.address.country} -{" "}
                  {siteConfig.company.address.postalCode}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#1E5F74] shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <HeartHandshake className="w-4 h-4 text-[#D9A441] shrink-0" />
                <span>Estd. {siteConfig.company.establishedYear}</span>
              </li>
            </ul>
          </div>
        </div>

        <GradientDivider variant="subtle" width="full" className="my-0" />

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <div>
            © {new Date().getFullYear()} {siteConfig.company.name}. All rights
            reserved. Built for Uttarkashi & Gangotri Sanctuary Operators.
          </div>

          <div className="flex items-center space-x-6">
            <Link href="/contact" className="hover:text-stone-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-stone-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/about" className="hover:text-stone-300 transition-colors">
              Environmental Pledge
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
