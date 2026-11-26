import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all duration-200",
        hover ? "hover:shadow-md hover:-translate-y-[2px]" : "",
        className
      )}
    >
      {children}
    </div>
  );
}
