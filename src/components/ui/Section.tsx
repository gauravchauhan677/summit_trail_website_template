import React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "default" | "muted" | "primary" | "secondary" | "glass" | "dark";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  as?: React.ElementType;
}

const variantMap = {
  default: "bg-[var(--bg-current)] text-[var(--fg-current)]",
  muted: "bg-stone-100/70 dark:bg-stone-900/40 text-[var(--fg-current)]",
  primary: "bg-[#0B1F33] text-white",
  secondary: "bg-[#1E5F74] text-white",
  glass: "glass-card text-[var(--fg-current)]",
  dark: "bg-[#06101B] text-white",
};

const paddingMap = {
  none: "py-0",
  sm: "py-8 md:py-12",
  md: "py-12 md:py-16 lg:py-20",
  lg: "py-16 md:py-24 lg:py-32",
  xl: "py-24 md:py-32 lg:py-40",
};

export const Section: React.FC<SectionProps> = ({
  children,
  variant = "default",
  padding = "lg",
  as: Component = "section",
  className,
  ...props
}) => {
  return (
    <Component
      className={cn(
        "relative overflow-hidden transition-colors duration-300",
        variantMap[variant],
        paddingMap[padding],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
