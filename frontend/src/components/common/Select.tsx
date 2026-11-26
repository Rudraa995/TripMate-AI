import React from "react";
import { cn } from "@/lib/utils";

interface SelectProps {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  className?: string;
  icon?: React.ReactNode;
}

export default function Select({ label, value, onChange, options, icon, className }: SelectProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-[#142B50]">{label}</label>}
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</div>}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 pr-10 text-sm text-[#142B50] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:border-[#2563EB] disabled:cursor-not-allowed disabled:opacity-50",
            icon ? "pl-10" : "pl-4",
            className
          )}
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {icon && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">▾</div>}
      </div>
    </div>
  );
}
