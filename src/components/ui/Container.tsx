import React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  clean?: boolean;
}

const maxWidthMap = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  "2xl": "max-w-[1440px]",
  full: "max-w-full",
};

export const Container: React.FC<ContainerProps> = ({
  children,
  width = "xl",
  clean = false,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        !clean && "px-4 sm:px-6 lg:px-8",
        maxWidthMap[width],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
