import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success";
  className?: string;
  children: React.ReactNode;
}

const badgeVariants = {
  default: "bg-[#142B50] text-white",
  secondary: "bg-[#2563EB] text-white",
  destructive: "bg-red-500 text-white",
  outline: "border border-gray-200 bg-white text-[#142B50]",
  success: "bg-green-500 text-white",
};

export default function Badge({ variant = "default", className, children }: BadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
      badgeVariants[variant],
      className
    )}>
      {children}
    </span>
  );
}
