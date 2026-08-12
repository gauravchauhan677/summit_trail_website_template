"use client";

import React, { useState } from "react";
import { Trek } from "@/data/treks";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  MessageSquare,
  Phone,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  Send,
  UserCheck,
} from "lucide-react";

export interface StickyBookingCardProps {
  trek: Trek;
}

export const StickyBookingCard: React.FC<StickyBookingCardProps> = ({ trek }) => {
  const [selectedMonth, setSelectedMonth] = useState("May 2026");
  const [trekkerCount, setTrekkerCount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const whatsappMessage = encodeURIComponent(
    `Hi ${siteConfig.company.name}! I would like to book/enquire about the ${trek.title} (${trek.duration}) for ${trekkerCount} trekker(s) in ${selectedMonth}.`
  );

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <aside className="sticky top-28 space-y-6">
      <div className="p-6 sm:p-8 rounded-3xl glass-card border border-stone-200 dark:border-stone-800 shadow-himalayan-lg space-y-6 bg-white/90 dark:bg-stone-900/90 backdrop-blur-xl">
        {/* Price Tag Header */}
        <div className="pb-4 border-b border-stone-200 dark:border-stone-800 flex items-end justify-between">
          <div>
            <span className="text-xs text-[var(--muted-current)] uppercase tracking-wider font-semibold block">
              Trek Package Price
            </span>
            <div className="flex items-baseline space-x-2.5">
              <span className="font-heading font-black text-3xl text-[#0B1F33] dark:text-white">
                ₹{trek.price.toLocaleString("en-IN")}
              </span>
              {trek.originalPrice && (
                <span className="text-sm text-stone-400 line-through font-medium">
                  ₹{trek.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
              All Inclusive (Taxes, Permits & Meals)
            </span>
          </div>

          <Badge variant="accent" size="sm">
            Best Value
          </Badge>
        </div>

        {/* Departure Month Picker */}
        <div className="space-y-2">
          <label className="text-xs font-heading font-bold text-[var(--fg-current)] flex items-center space-x-1.5">
            <Calendar className="w-4 h-4 text-[#D9A441]" />
            <span>Select Preferred Month</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {["May 2026", "Jun 2026", "Sep 2026", "Oct 2026"].map((month) => (
              <button
                key={month}
                type="button"
                onClick={() => setSelectedMonth(month)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selectedMonth === month
                    ? "bg-[#0B1F33] text-[#D9A441] border-[#D9A441]"
                    : "border-stone-200 dark:border-stone-800 text-[var(--fg-current)] hover:border-[#1E5F74]"
                }`}
              >
                {month}
              </button>
            ))}
          </div>
        </div>

        {/* Number of Trekkers Picker */}
        <div className="space-y-2">
          <label className="text-xs font-heading font-bold text-[var(--fg-current)] flex items-center space-x-1.5">
            <UserCheck className="w-4 h-4 text-[#1E5F74]" />
            <span>Trekkers Count</span>
          </label>
          <div className="flex items-center space-x-3">
            {[1, 2, 3, 4, "5+"].map((cnt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setTrekkerCount(typeof cnt === "number" ? cnt : 5)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  trekkerCount === (typeof cnt === "number" ? cnt : 5)
                    ? "bg-[#1E5F74] text-white border-[#1E5F74]"
                    : "border-stone-200 dark:border-stone-800 text-[var(--fg-current)]"
                }`}
              >
                {cnt}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <Button
            href={`https://wa.me/${siteConfig.contact.whatsapp.replace("+", "")}?text=${whatsappMessage}`}
            external
            variant="accent"
            size="lg"
            fullWidth
            leftIcon={<MessageSquare className="w-5 h-5 text-[#0B1F33]" />}
            className="shadow-gold-glow font-bold py-3.5"
          >
            Book via WhatsApp Desk
          </Button>

          <Button
            href={`tel:${siteConfig.contact.phone}`}
            variant="outline"
            size="md"
            fullWidth
            leftIcon={<Phone className="w-4 h-4 text-[#1E5F74]" />}
          >
            Call {siteConfig.contact.phoneFormatted}
          </Button>
        </div>

        {/* Quick Callback Form */}
        <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
          <span className="text-xs font-heading font-bold text-[var(--fg-current)] block">
            Request Callback from Native Guide
          </span>

          {isSubmitted ? (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Callback request received! We will reach out shortly.</span>
            </div>
          ) : (
            <form onSubmit={handleEnquiry} className="space-y-2">
              <input
                type="tel"
                required
                placeholder="Enter your phone number"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent text-xs text-[var(--fg-current)] focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
              />
              <Button
                type="submit"
                variant="primary"
                size="sm"
                fullWidth
                disabled={isSubmitting}
                rightIcon={<Send className="w-3.5 h-3.5" />}
              >
                {isSubmitting ? "Submitting..." : "Get Quick Itinerary PDF"}
              </Button>
            </form>
          )}
        </div>

        {/* Guaranteed Protection Pills */}
        <div className="space-y-2 pt-2 text-[11px] text-[var(--muted-current)] font-medium">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Guaranteed Forest Permits & Insurance</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>100% Refund Buffer Policy</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
