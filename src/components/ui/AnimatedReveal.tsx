"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeUp, fadeIn, fadeDown, scaleUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface AnimatedRevealProps {
  children: React.ReactNode;
  animation?: "fade-up" | "fade-in" | "fade-down" | "scale";
  delay?: number;
  duration?: number;
  className?: string;
  width?: "fit" | "full";
  once?: boolean;
}

const animationVariantsMap = {
  "fade-up": fadeUp,
  "fade-in": fadeIn,
  "fade-down": fadeDown,
  scale: scaleUp,
};

export const AnimatedReveal: React.FC<AnimatedRevealProps> = ({
  children,
  animation = "fade-up",
  delay = 0,
  duration,
  className,
  width = "fit",
  once = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.2 });

  const selectedVariants = animationVariantsMap[animation];

  // Custom transition override if duration or delay are passed
  const customVariants = {
    hidden: selectedVariants.hidden,
    visible: {
      ...selectedVariants.visible,
      transition: {
        ...(typeof selectedVariants.visible === "object" && "transition" in selectedVariants.visible
          ? selectedVariants.visible.transition
          : {}),
        delay,
        ...(duration ? { duration } : {}),
      },
    },
  };

  return (
    <div
      ref={ref}
      className={cn(
        width === "full" ? "w-full" : "inline-block",
        className
      )}
    >
      <motion.div
        variants={customVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className={width === "full" ? "w-full" : undefined}
      >
        {children}
      </motion.div>
    </div>
  );
};
