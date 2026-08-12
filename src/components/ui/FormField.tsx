import React from "react";
import { cn } from "@/lib/utils";
import { AlertCircle } from "lucide-react";

export interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  required = false,
  icon,
  children,
  className,
}) => {
  return (
    <div className={cn("space-y-1.5 flex-1", className)}>
      <label className="text-xs font-heading font-bold text-[var(--fg-current)] flex items-center justify-between">
        <span className="flex items-center space-x-1.5">
          {icon && <span className="text-[#D9A441]">{icon}</span>}
          <span>{label}</span>
          {required && <span className="text-rose-500">*</span>}
        </span>
      </label>

      <div className="relative">{children}</div>

      {error && (
        <div className="flex items-center space-x-1 text-xs text-rose-500 pt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
