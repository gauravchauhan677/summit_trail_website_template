"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MessageSquare, Compass, ArrowRight, Mountain } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md cursor-pointer"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm sm:max-w-md bg-[#0B1F33] text-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-white/15"
          >
            {/* Header / Brand */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D9A441] via-[#C89330] to-[#9C701B] text-[#0B1F33] flex items-center justify-center font-black text-xl shadow-md shrink-0">
                    {siteConfig.logo.symbol}
                  </div>
                  <div>
                    <span className="font-heading font-extrabold text-lg text-white block leading-tight">
                      {siteConfig.company.name}
                    </span>
                    <span className="text-xs text-[#D9A441] font-semibold flex items-center space-x-1">
                      <Mountain className="w-3 h-3" />
                      <span>{siteConfig.company.baseLocation} HQ • {siteConfig.company.region}</span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-2.5 rounded-xl bg-white/10 text-stone-200 hover:text-white hover:bg-white/20 transition-colors cursor-pointer border border-white/10"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-6 space-y-2">
                {siteConfig.navigation.main.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between p-3.5 rounded-2xl transition-all font-heading font-semibold text-base group ${
                        isActive
                          ? "bg-[#1E5F74] text-white font-extrabold border border-white/20 shadow-md"
                          : "text-stone-200 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center space-x-3">
                        <Compass className={`w-4 h-4 ${isActive ? "text-[#D9A441]" : "text-[#D9A441] opacity-70 group-hover:opacity-100"}`} />
                        <span>{item.label}</span>
                      </span>

                      <div className="flex items-center space-x-2">
                        {item.badge && (
                          <span className="px-2 py-0.5 text-[9px] font-black uppercase rounded-full bg-[#D9A441] text-[#0B1F33]">
                            {item.badge}
                          </span>
                        )}
                        <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#D9A441] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Quick Contact & Action Footer */}
            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <div className="text-xs text-[#D9A441] uppercase tracking-widest font-extrabold flex items-center space-x-1.5">
                <Mountain className="w-3.5 h-3.5" />
                <span>Direct Himalayan Desk</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center justify-center space-x-2 p-3 rounded-xl bg-white/5 border border-white/10 text-stone-200 hover:bg-white/10 hover:text-white transition-colors text-xs font-bold"
                >
                  <Phone className="w-4 h-4 text-[#1E5F74]" />
                  <span>Call Office</span>
                </a>

                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-900/60 transition-colors text-xs font-bold"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <Button
                href={siteConfig.hero.ctaPrimary.href}
                variant="accent"
                fullWidth
                onClick={onClose}
                rightIcon={<ArrowRight className="w-4 h-4 text-[#0B1F33]" />}
                className="font-extrabold shadow-gold-glow py-3.5"
              >
                Explore Treks & Expeditions
              </Button>

              <div className="text-center text-[11px] text-stone-500 pt-1">
                © {new Date().getFullYear()} {siteConfig.company.name}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
