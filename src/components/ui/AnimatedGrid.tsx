"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface AnimatedGridProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4 | 5;
  staggerDelay?: number;
  gap?: "sm" | "md" | "lg" | "xl";
  className?: string;
  once?: boolean;
}

const colsMap = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
};

const gapMap = {
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-8 md:gap-10",
  xl: "gap-10 md:gap-12",
};

export const AnimatedGrid: React.FC<AnimatedGridProps> = ({
  children,
  cols = 3,
  staggerDelay = 0.1,
  gap = "lg",
  className,
  once = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.15 });

  const containerVariants = {
    hidden: staggerContainer.hidden,
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.05,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={cn("grid w-full", colsMap[cols], gapMap[gap], className)}
    >
      {React.Children.map(children, (child, idx) => {
        if (!React.isValidElement(child)) return child;
        return (
          <motion.div key={idx} variants={staggerItem} className="h-full">
            {child}
          </motion.div>
        );
      })}
    </motion.div>
  );
};
