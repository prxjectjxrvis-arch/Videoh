"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "glass";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-xl px-4 py-2.5 text-sm transition-all duration-200",
          "focus:outline-none focus:ring-2 focus:ring-offset-2",
          "disabled:opacity-50 disabled:pointer-events-none",
          "placeholder:text-gray-400",
          {
            "bg-white border border-gray-200 text-gray-900 focus:ring-blue-500 focus:border-blue-500":
              variant === "default",
            "bg-white/20 backdrop-blur-xl border border-white/30 text-white focus:ring-white/50 focus:border-white/50":
              variant === "glass",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
