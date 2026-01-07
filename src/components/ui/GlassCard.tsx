"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  blur?: "sm" | "md" | "lg" | "xl";
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, blur = "xl", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-white/20 border border-white/30 shadow-lg",
          "rounded-2xl",
          {
            "backdrop-blur-sm": blur === "sm",
            "backdrop-blur-md": blur === "md",
            "backdrop-blur-lg": blur === "lg",
            "backdrop-blur-xl": blur === "xl",
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
