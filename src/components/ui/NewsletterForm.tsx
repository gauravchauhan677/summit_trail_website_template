"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Mail, CheckCircle2, Send } from "lucide-react";

export const NewsletterForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
    }, 700);
  };

  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
      <div className="space-y-1">
        <h4 className="font-heading font-bold text-white text-base flex items-center space-x-2">
          <Mail className="w-4 h-4 text-[#D9A441]" />
          <span>Himalayan Trail Updates</span>
        </h4>
        <p className="text-xs text-stone-400">
          Subscribe for Gangotri season permit alerts, weather reports, and new route releases.
        </p>
      </div>

      {isSubscribed ? (
        <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-medium flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Subscribed! You will receive high-altitude trail updates.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email..."
            className="px-3.5 py-2.5 rounded-xl border border-white/20 bg-black/40 text-xs text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#D9A441] flex-1"
          />
          <Button
            type="submit"
            variant="accent"
            size="sm"
            disabled={isSubmitting}
            rightIcon={<Send className="w-3.5 h-3.5 text-[#0B1F33]" />}
            className="shrink-0 font-bold"
          >
            {isSubmitting ? "Joining..." : "Subscribe"}
          </Button>
        </form>
      )}
    </div>
  );
};
