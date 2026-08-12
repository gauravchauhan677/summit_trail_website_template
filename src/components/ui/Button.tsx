"use client";

import React from "react";
import Link from "next/link";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: "accent" | "primary" | "secondary" | "outline" | "ghost" | "glass";
  size?: "sm" | "md" | "lg" | "icon";
  href?: string;
  external?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles = {
  accent:
    "bg-[#D9A441] text-[#0B1F33] hover:bg-[#C29033] shadow-md shadow-[#D9A441]/20 font-semibold border border-[#D9A441]",
  primary:
    "bg-[#0B1F33] text-white hover:bg-[#15324F] shadow-md shadow-[#0B1F33]/20 font-medium border border-[#0B1F33]",
  secondary:
    "bg-[#1E5F74] text-white hover:bg-[#16495A] shadow-md shadow-[#1E5F74]/20 font-medium border border-[#1E5F74]",
  outline:
    "bg-transparent border border-[#0B1F33] dark:border-white/30 text-[#0B1F33] dark:text-white hover:bg-[#0B1F33] hover:text-white dark:hover:bg-white dark:hover:text-[#0B1F33] font-medium",
  ghost:
    "bg-transparent text-[var(--fg-current)] hover:bg-stone-200/50 dark:hover:bg-stone-800/50 font-medium",
  glass:
    "glass-card text-[var(--fg-current)] hover:bg-white/90 dark:hover:bg-slate-800/90 font-medium border border-white/40 shadow-sm",
};

const sizeStyles = {
  sm: "text-xs px-3.5 py-2 rounded-lg gap-1.5",
  md: "text-sm px-5 py-2.5 rounded-xl gap-2",
  lg: "text-base px-7 py-3.5 rounded-xl gap-2.5 font-semibold",
  icon: "p-2.5 rounded-xl justify-center items-center",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "accent",
      size = "md",
      href,
      external = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className,
      ...props
    },
    ref
  ) => {
    const baseClasses = cn(
      "inline-flex items-center justify-center tracking-wide transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#D9A441]/50 disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer",
      variantStyles[variant],
      sizeStyles[size],
      fullWidth && "w-full",
      className
    );

    const content = (
      <>
        {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
      </>
    );

    if (href) {
      if (external) {
        return (
          <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={baseClasses}
          >
            {content}
          </motion.a>
        );
      }

      return (
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-block"
        >
          <Link href={href} className={baseClasses}>
            {content}
          </Link>
        </motion.div>
      );
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={baseClasses}
        {...props}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
