"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useStore } from "@/lib/store";
import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authed, setAuthed] = useState<boolean | null>(null);
  const router = useRouter();
  const { updateUser } = useStore();

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        let res = await fetch("/api/auth/me");
        if (res.status === 401) {
          const r = await fetch("/api/auth/refresh", { method: "POST" });
          if (r.ok) res = await fetch("/api/auth/me");
        }
        if (!mounted) return;
        if (res.ok) {
          const data = await res.json();
          setAuthed(true);
          if (data.user) updateUser({ name: data.user.name, email: data.user.email, gender: data.user.gender });
        } else {
          setAuthed(false);
          router.replace("/login");
        }
      } catch {
        if (!mounted) return;
        setAuthed(false);
        router.replace("/login");
      }
    })();
    return () => { mounted = false; };
  }, [router, updateUser]);

  if (authed !== true) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-[#F5F7FC]">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
