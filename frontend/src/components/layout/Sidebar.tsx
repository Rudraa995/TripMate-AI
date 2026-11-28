"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  LayoutDashboard, MessageSquare, Map, Compass, Wallet, Briefcase, User, ChevronLeft, ChevronRight, HelpCircle, LogOut,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "AI Chatbot", href: "/chatbot", icon: MessageSquare },
  { label: "AI Trip Planner", href: "/planner", icon: Map },
  { label: "Explore Destinations", href: "/destinations", icon: Compass },
  { label: "Budget Tracker", href: "/budget", icon: Wallet },
  { label: "My Trips", href: "/trips", icon: Briefcase },
  { label: "My Profile", href: "/profile", icon: User },
];

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = async () => {
    const { authClient } = await import("@/lib/auth-client");
    await authClient.signOut();
    router.push("/login");
  };

  const isActive = (href: string) => (href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href));

  const content = (
    <div className="flex flex-col h-full bg-[#142B50] text-white">
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-[#FFB938] flex items-center justify-center text-[#142B50] font-bold">T</div>
          {!collapsed && <span className="font-bold text-lg">TripMate AI</span>}
        </div>
        <button className="hidden lg:block text-white/70 hover:text-white" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={20} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-2">
        <Link href="/help" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10 w-full">
          <HelpCircle size={18} /> {!collapsed && "Help & Support"}
        </Link>
        <button onClick={logout} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10 w-full">
          <LogOut size={18} /> {!collapsed && "Logout"}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className={`hidden lg:flex flex-col ${collapsed ? "w-20" : "w-64"} transition-all duration-300 h-screen sticky top-0`}>
        {content}
      </aside>
      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-64">{content}</aside>
        </div>
      )}
    </>
  );
}
