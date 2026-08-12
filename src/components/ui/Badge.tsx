import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "accent" | "secondary" | "primary" | "outline" | "glass";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
}

const variantMap = {
  accent:
    "bg-[#D9A441]/15 text-[#D9A441] border border-[#D9A441]/30 font-medium",
  secondary:
    "bg-[#1E5F74]/15 text-[#1E5F74] dark:text-[#60A5FA] border border-[#1E5F74]/30 font-medium",
  primary:
    "bg-[#0B1F33] text-white border border-[#0B1F33] font-medium",
  outline:
    "bg-transparent text-[var(--fg-current)] border border-stone-300 dark:border-stone-700 font-medium",
  glass:
    "glass-card text-[var(--fg-current)] border border-white/40 shadow-xs font-medium",
};

const sizeMap = {
  sm: "text-[10px] px-2 py-0.5 rounded-full gap-1 tracking-wider uppercase",
  md: "text-xs px-2.5 py-1 rounded-full gap-1.5 font-medium tracking-wide",
  lg: "text-sm px-3.5 py-1.5 rounded-full gap-2 font-medium tracking-wide",
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "accent",
  size = "md",
  icon,
  className,
  ...props
}) => {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center transition-colors select-none",
        variantMap[variant],
        sizeMap[size],
        className
      )}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
