import React from "react";
import { cn } from "@/lib/utils";

export interface GradientDividerProps {
  variant?: "accent" | "glacier" | "subtle" | "himalayan";
  width?: "sm" | "md" | "lg" | "full";
  align?: "left" | "center" | "right";
  className?: string;
}

const variantStyles = {
  accent: "bg-gradient-to-r from-transparent via-[#D9A441] to-transparent",
  glacier: "bg-gradient-to-r from-transparent via-[#1E5F74] to-transparent",
  subtle: "bg-gradient-to-r from-transparent via-stone-300 dark:via-stone-700 to-transparent",
  himalayan: "bg-gradient-to-r from-[#0B1F33] via-[#D9A441] to-[#1E5F74]",
};

const widthStyles = {
  sm: "w-24",
  md: "w-48",
  lg: "w-96",
  full: "w-full",
};

const alignStyles = {
  left: "mr-auto",
  center: "mx-auto",
  right: "ml-auto",
};

export const GradientDivider: React.FC<GradientDividerProps> = ({
  variant = "accent",
  width = "md",
  align = "center",
  className,
}) => {
  return (
    <div
      className={cn(
        "h-[2px] opacity-80 my-6 rounded-full transition-all duration-300",
        variantStyles[variant],
        widthStyles[width],
        alignStyles[align],
        className
      )}
      role="separator"
    />
  );
};
