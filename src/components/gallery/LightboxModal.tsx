"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GalleryPhoto } from "@/data/gallery-full";
import { Badge } from "@/components/ui/Badge";
import {
  getOptimizedImagePath,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

export interface LightboxModalProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photo,
  onClose,
  onPrev,
  onNext,
}) => {
  // Prevent body scroll & attach escape key listener
  useEffect(() => {
    if (photo) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowLeft") onPrev();
        if (e.key === "ArrowRight") onNext();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "unset";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [photo, onClose, onPrev, onNext]);

  if (!photo) return null;

  const imagePath = getOptimizedImagePath(
    photo.image.category,
    photo.image.filename,
    1920,
    "webp"
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 250 }}
          className="relative z-10 w-full max-w-5xl bg-[#0B1F33] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
        >
          {/* Top Bar */}
          <div className="p-4 sm:p-5 flex items-center justify-between border-b border-white/10 bg-black/40">
            <div className="flex items-center space-x-3">
              <Badge variant="accent" size="sm">
                {photo.categoryLabel}
              </Badge>
              <span className="text-xs text-stone-300 flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#1E5F74]" />
                <span>{photo.location}</span>
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div className="relative min-h-[50vh] max-h-[70vh] sm:min-h-[60vh] w-full bg-black flex items-center justify-center overflow-hidden group">
            <Image
              src={imagePath}
              alt={generateAltText(photo.title, photo.location)}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
              placeholder="blur"
              blurDataURL={HIMALAYAN_BLUR_DATA_URL}
              className="object-contain"
            />

            {/* Prev / Next Nav Buttons */}
            <button
              onClick={onPrev}
              className="absolute left-4 p-3 rounded-full bg-black/60 text-white hover:bg-[#D9A441] hover:text-[#0B1F33] transition-all cursor-pointer backdrop-blur-md border border-white/10"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={onNext}
              className="absolute right-4 p-3 rounded-full bg-black/60 text-white hover:bg-[#D9A441] hover:text-[#0B1F33] transition-all cursor-pointer backdrop-blur-md border border-white/10"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Caption Bar */}
          <div className="p-5 bg-[#0B1F33] border-t border-white/10 space-y-1">
            <h3 className="font-heading font-extrabold text-lg text-white">
              {photo.title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 font-normal">
              {photo.caption}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
