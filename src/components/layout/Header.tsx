"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Menu, Phone, MessageSquare, Mountain, Compass } from "lucide-react";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner Contact Line */}
      <div className="bg-[#06101B] text-stone-300 text-xs py-2 px-4 border-b border-white/10 hidden sm:block">
        <Container width="2xl" className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 text-stone-300">
              <Mountain className="w-3.5 h-3.5 text-[#D9A441]" />
              <span className="font-medium">
                {siteConfig.company.baseLocation} HQ: {siteConfig.company.region}
              </span>
            </span>
            <span className="hidden md:inline text-stone-600">•</span>
            <span className="hidden md:inline text-stone-400">
              {siteConfig.contact.workingHours}
            </span>
          </div>

          <div className="flex items-center space-x-6 font-medium">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center space-x-1.5 text-stone-300 hover:text-[#D9A441] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#1E5F74]" />
              <span>{siteConfig.contact.phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </Container>
      </div>

      {/* Sticky Main Navigation */}
      <header
        className={`sticky top-0 z-50 w-full bg-[#0B1F33] text-white border-b border-white/10 shadow-xl transition-all duration-300 ${
          isScrolled ? "py-2.5 bg-[#0B1F33]/98 backdrop-blur-xl shadow-2xl" : "py-3.5"
        }`}
      >
        <Container width="2xl" className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#D9A441] via-[#C89330] to-[#9C701B] text-[#0B1F33] flex items-center justify-center font-black text-xl shadow-md group-hover:scale-105 transition-transform shrink-0 border border-white/10">
              {siteConfig.logo.symbol}
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-black text-base sm:text-xl tracking-tight text-white leading-tight group-hover:text-[#D9A441] transition-colors">
                {siteConfig.company.shortName}
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-wider uppercase font-bold text-[#D9A441]">
                Treks & Expeditions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 font-heading text-xs sm:text-sm font-semibold">
            {siteConfig.navigation.main.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 ${
                    isActive
                      ? "text-[#D9A441] bg-white/10 font-bold border border-[#D9A441]/40 shadow-xs"
                      : "text-stone-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[9px] font-black uppercase rounded-full bg-[#D9A441] text-[#0B1F33]">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            {/* Desktop CTA */}
            <div className="hidden sm:block">
              <Button
                href={siteConfig.hero.ctaPrimary.href}
                variant="accent"
                size="sm"
                leftIcon={<Compass className="w-4 h-4 text-[#0B1F33]" />}
                className="font-extrabold shadow-gold-glow"
              >
                {siteConfig.hero.ctaPrimary.label}
              </Button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden flex items-center space-x-2 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-[#D9A441] hover:text-[#0B1F33] transition-all cursor-pointer shadow-xs active:scale-95 group"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5 text-[#D9A441] group-hover:text-[#0B1F33] transition-colors" />
              <span className="text-xs font-heading font-extrabold tracking-wider uppercase text-white group-hover:text-[#0B1F33]">
                Menu
              </span>
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Slide-Over Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};
