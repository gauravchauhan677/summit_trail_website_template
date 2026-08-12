"use client";

import React, { useState } from "react";
import { Trek } from "@/data/treks";
import { Heading } from "@/components/ui/Heading";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface FAQAccordionProps {
  trek: Trek;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ trek }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="space-y-6">
      <Heading eyebrow="Got Questions?" size="lg">
        Frequently Asked Questions
      </Heading>

      <div className="space-y-3">
        {trek.faq.map((faqItem, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={idx}
              className="rounded-2xl glass-card border border-stone-200 dark:border-stone-800 overflow-hidden transition-colors"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-100/50 dark:hover:bg-stone-800/40 transition-colors"
              >
                <span className="font-heading font-bold text-base text-[var(--fg-current)] flex items-center space-x-3">
                  <HelpCircle className="w-4 h-4 text-[#D9A441] shrink-0" />
                  <span>{faqItem.question}</span>
                </span>

                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="p-1 rounded-lg bg-stone-200/60 dark:bg-stone-800 text-[var(--fg-current)] shrink-0"
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="px-5 pb-5 pt-1 text-sm text-[var(--muted-current)] leading-relaxed border-t border-stone-200/40 dark:border-stone-800/40">
                      {faqItem.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
