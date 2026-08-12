"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { treksData } from "@/data/treks";
import { ContactCard } from "@/components/ui/ContactCard";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Mountain,
  Compass,
} from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  trek: string;
  month: string;
  trekkersCount: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const ContactPageClient: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    trek: "gaumukh-tapovan-trek",
    month: "May 2026",
    trekkersCount: "2",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name.";
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      newErrors.phone = "Please enter a valid contact number.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Please write a brief note about your trek plans.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="space-y-12">
      {/* Quick Contact Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ContactCard
          title="WhatsApp Desk"
          subtitle="Instant Route & Permit Response"
          value={siteConfig.contact.whatsappFormatted}
          icon={<MessageSquare className="w-5 h-5 text-emerald-400" />}
          actionLabel="Chat on WhatsApp"
          actionHref={`https://wa.me/${siteConfig.contact.whatsapp.replace("+", "")}`}
          external
          variant="emerald"
        />

        <ContactCard
          title="Phone Call Desk"
          subtitle="Mon - Sat: 8 AM - 8 PM IST"
          value={siteConfig.contact.phoneFormatted}
          icon={<Phone className="w-5 h-5 text-[#1E5F74]" />}
          actionLabel="Call Office Direct"
          actionHref={`tel:${siteConfig.contact.phone}`}
          variant="secondary"
        />

        <ContactCard
          title="Email Support"
          subtitle="Itineraries & Custom Permits"
          value={siteConfig.contact.email}
          icon={<Mail className="w-5 h-5 text-[#D9A441]" />}
          actionLabel="Send Email Inquiry"
          actionHref={`mailto:${siteConfig.contact.email}`}
          variant="accent"
        />
      </div>

      {/* Main Form & Location Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Office Address, Map & Socials (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl glass-card border border-stone-200 dark:border-stone-800 space-y-6">
            <div>
              <span className="text-xs font-semibold text-[#D9A441] tracking-wider uppercase">
                Sanctuary Headquarters
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-[var(--fg-current)] mt-1">
                {siteConfig.company.name}
              </h3>
            </div>

            <div className="space-y-4 text-sm text-[var(--fg-current)]">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#D9A441] shrink-0 mt-0.5" />
                <span>
                  <strong>Address:</strong> {siteConfig.company.address.street},{" "}
                  {siteConfig.company.address.city},{" "}
                  {siteConfig.company.address.state},{" "}
                  {siteConfig.company.address.country} -{" "}
                  {siteConfig.company.address.postalCode}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-[#1E5F74] shrink-0" />
                <span>
                  <strong>Working Hours:</strong> {siteConfig.contact.workingHours}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <Compass className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>
                  <strong>Base Location:</strong> {siteConfig.company.baseLocation} • {siteConfig.company.region}
                </span>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="pt-4 border-t border-stone-200/60 dark:border-stone-800 space-y-3">
              <span className="text-xs font-heading font-bold text-[var(--fg-current)] block">
                Follow Our High-Altitude Expeditions:
              </span>
              <SocialLinks />
            </div>
          </div>

          {/* Interactive Map Placeholder */}
          <div className="p-6 rounded-3xl bg-[#0B1F33] text-white border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#D9A441] uppercase tracking-widest flex items-center space-x-1.5">
                <Mountain className="w-4 h-4" />
                <span>Uttarkashi Base HQ Map</span>
              </span>
              <span className="text-[10px] text-stone-400">GPS: 30.7268° N, 78.4432° E</span>
            </div>

            <div className="relative h-44 rounded-2xl bg-[#1E5F74]/30 border border-white/10 flex items-center justify-center p-4 text-center">
              <div className="space-y-1">
                <MapPin className="w-8 h-8 mx-auto text-[#D9A441]" />
                <div className="font-heading font-bold text-sm text-white">
                  {siteConfig.company.baseLocation} Desk
                </div>
                <div className="text-xs text-stone-300">
                  Main Gangotri Highway • Opposite Forest Checkpoint
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Inquiry Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-8 rounded-3xl glass-card border border-stone-200 dark:border-stone-800 space-y-6">
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-[var(--fg-current)]">
                Plan Your Expedition
              </h3>
              <p className="text-xs sm:text-sm text-[var(--muted-current)] mt-1">
                Fill out the form below to receive customized itineraries, permit assistance, and transparent pricing.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-heading font-bold text-xl text-[var(--fg-current)]">
                  Inquiry Received Successfully!
                </h4>
                <p className="text-sm text-[var(--muted-current)] max-w-md mx-auto">
                  Thank you, <strong className="text-[var(--fg-current)]">{formData.name}</strong>. Our Uttarkashi mountain desk has received your request and will reach out via WhatsApp or email within 2-4 hours.
                </p>
                <Button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      trek: "gaumukh-tapovan-trek",
                      month: "May 2026",
                      trekkersCount: "2",
                      message: "",
                    });
                  }}
                  variant="outline"
                  size="sm"
                >
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Your Full Name" required error={errors.name}>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent text-xs text-[var(--fg-current)] focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
                    />
                  </FormField>

                  <FormField label="Email Address" required error={errors.email}>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rahul@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent text-xs text-[var(--fg-current)] focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField label="WhatsApp / Phone" required error={errors.phone}>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent text-xs text-[var(--fg-current)] focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
                    />
                  </FormField>

                  <FormField label="Select Route">
                    <select
                      name="trek"
                      value={formData.trek}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-100 dark:bg-stone-800 text-xs text-[var(--fg-current)] focus:outline-none focus:ring-2 focus:ring-[#D9A441] cursor-pointer"
                    >
                      {treksData.map((t) => (
                        <option key={t.id} value={t.slug}>
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Preferred Month">
                    <select
                      name="month"
                      value={formData.month}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-100 dark:bg-stone-800 text-xs text-[var(--fg-current)] focus:outline-none focus:ring-2 focus:ring-[#D9A441] cursor-pointer"
                    >
                      <option value="May 2026">May 2026</option>
                      <option value="Jun 2026">Jun 2026</option>
                      <option value="Sep 2026">Sep 2026</option>
                      <option value="Oct 2026">Oct 2026</option>
                      <option value="Nov 2026">Nov 2026</option>
                    </select>
                  </FormField>
                </div>

                <FormField label="Message / Special Requirements" required error={errors.message}>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your trek experience, group size, or custom date requests..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent text-xs text-[var(--fg-current)] focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
                  />
                </FormField>

                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  fullWidth
                  disabled={isSubmitting}
                  rightIcon={<Send className="w-4 h-4" />}
                  className="shadow-gold-glow font-bold py-3.5"
                >
                  {isSubmitting ? "Submitting Inquiry..." : "Submit Expedition Inquiry"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
