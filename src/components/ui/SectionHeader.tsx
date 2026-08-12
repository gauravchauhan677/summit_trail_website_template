import React from "react";
import { Heading, HeadingProps } from "@/components/ui/Heading";
import { GradientDivider } from "@/components/ui/GradientDivider";

export interface SectionHeaderProps extends HeadingProps {
  showDivider?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  children,
  eyebrow,
  subtitle,
  align = "center",
  showDivider = true,
  inverted = false,
  ...props
}) => {
  return (
    <div className="space-y-4">
      <Heading
        eyebrow={eyebrow}
        subtitle={subtitle}
        align={align}
        inverted={inverted}
        {...props}
      >
        {children}
      </Heading>

      {showDivider && (
        <GradientDivider
          variant={inverted ? "accent" : "himalayan"}
          width="md"
          align={align}
        />
      )}
    </div>
  );
};
