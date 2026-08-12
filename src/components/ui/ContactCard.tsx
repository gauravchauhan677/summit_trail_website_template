import React from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export interface ContactCardProps {
  title: string;
  subtitle: string;
  value: string;
  icon: React.ReactNode;
  actionLabel: string;
  actionHref: string;
  external?: boolean;
  variant?: "accent" | "secondary" | "primary" | "emerald";
  className?: string;
}

export const ContactCard: React.FC<ContactCardProps> = ({
  title,
  subtitle,
  value,
  icon,
  actionLabel,
  actionHref,
  external = false,
  variant = "accent",
  className,
}) => {
  return (
    <div
      className={cn(
        "p-6 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 space-y-4 hover:shadow-himalayan-lg transition-all duration-300 flex flex-col justify-between group",
        className
      )}
    >
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#0B1F33] text-[#D9A441] flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform">
            {icon}
          </div>
          <div>
            <h4 className="font-heading font-bold text-base text-[var(--fg-current)]">
              {title}
            </h4>
            <span className="text-xs text-[var(--muted-current)]">
              {subtitle}
            </span>
          </div>
        </div>

        <div className="font-mono text-sm font-semibold text-[var(--fg-current)] pt-1">
          {value}
        </div>
      </div>

      <Button
        href={actionHref}
        external={external}
        variant={variant === "emerald" ? "accent" : variant}
        size="sm"
        fullWidth
        className="mt-2"
      >
        {actionLabel}
      </Button>
    </div>
  );
};
