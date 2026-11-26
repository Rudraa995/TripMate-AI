"use client";
import React, { useEffect } from "react";
import { CheckCircle, XCircle, Info } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
}

export default function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  const icons = { success: <CheckCircle size={18} />, error: <XCircle size={18} />, info: <Info size={18} /> };
  const colors = { success: "bg-green-500", error: "bg-red-500", info: "bg-blue-500" };

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 text-white px-4 py-3 rounded-lg shadow-lg ${colors[type]}`}>
      {icons[type]}
      <span className="text-sm">{message}</span>
    </div>
  );
}
