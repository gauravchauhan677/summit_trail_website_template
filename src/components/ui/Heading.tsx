import React from "react";
import { cn } from "@/lib/utils";

export interface HeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "hero";
  eyebrow?: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  gradient?: boolean;
  inverted?: boolean;
}

const sizeMap = {
  sm: "text-lg md:text-xl font-bold tracking-tight",
  md: "text-xl md:text-2xl font-bold tracking-tight",
  lg: "text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight",
  xl: "text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight",
  "2xl": "text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight",
  hero: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]",
};

const alignMap = {
  left: "text-left items-start",
  center: "text-center items-center mx-auto",
  right: "text-right items-end ml-auto",
};

export const Heading: React.FC<HeadingProps> = ({
  children,
  as: Tag = "h2",
  size = "lg",
  eyebrow,
  subtitle,
  align = "left",
  gradient = false,
  inverted = false,
  className,
  ...props
}) => {
  return (
    <div className={cn("flex flex-col space-y-3", alignMap[align], className)} {...props}>
      {eyebrow && (
        <div className="inline-flex items-center space-x-2">
          <span className="h-px w-6 bg-[#D9A441]" />
          <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#D9A441]">
            {eyebrow}
          </span>
          <span className="h-px w-6 bg-[#D9A441]" />
        </div>
      )}

      <Tag
        className={cn(
          "font-heading font-bold",
          sizeMap[size],
          gradient
            ? "text-gradient-gold"
            : inverted
            ? "text-white"
            : "text-[var(--fg-current)]"
        )}
      >
        {children}
      </Tag>

      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg max-w-2xl font-normal leading-relaxed",
            inverted ? "text-stone-300" : "text-[var(--muted-current)]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
