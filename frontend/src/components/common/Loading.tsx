import React from "react";

export default function Loading({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2563EB] mr-3" />
      <span className="text-gray-500 text-sm">{text}</span>
    </div>
  );
}
