import React from "react";
import { cn } from "@/lib/utils";

export interface MountainSilhouetteProps {
  className?: string;
  fillColor?: string;
}

export const MountainSilhouette: React.FC<MountainSilhouetteProps> = ({
  className,
  fillColor = "#0B1F33",
}) => {
  return (
    <div className={cn("w-full overflow-hidden leading-none", className)}>
      <svg
        className="relative block w-full h-12 sm:h-16 lg:h-20"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,0 L0,120 L1200,120 L1200,80 L1080,45 L940,90 L810,25 L680,85 L540,10 L410,75 L280,35 L140,80 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
};
