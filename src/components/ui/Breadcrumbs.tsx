import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  inverted?: boolean;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  className,
  inverted = false,
}) => {
  // Schema.org BreadcrumbList JSON-LD Structured Data
  const breadcrumbListSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.seo.siteUrl,
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.label,
        item: item.href ? `${siteConfig.seo.siteUrl}${item.href}` : undefined,
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListSchema) }}
      />
      <nav aria-label="Breadcrumb" className={cn("inline-flex items-center", className)}>
        <ol className="flex items-center space-x-2 text-xs sm:text-sm font-medium">
          <li>
            <Link
              href="/"
              className={cn(
                "flex items-center space-x-1 transition-colors hover:text-[#D9A441]",
                inverted ? "text-stone-300" : "text-[var(--muted-current)]"
              )}
            >
              <Home className="w-3.5 h-3.5" />
              <span className="sr-only">Home</span>
            </Link>
          </li>

          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="flex items-center space-x-2">
                <ChevronRight
                  className={cn(
                    "w-3.5 h-3.5 shrink-0 opacity-60",
                    inverted ? "text-stone-400" : "text-stone-400"
                  )}
                />
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "transition-colors hover:text-[#D9A441] truncate max-w-[150px] sm:max-w-xs",
                      inverted ? "text-stone-300" : "text-[var(--muted-current)]"
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className={cn(
                      "font-semibold truncate max-w-[180px] sm:max-w-md",
                      inverted ? "text-[#D9A441]" : "text-[var(--fg-current)]"
                    )}
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};
