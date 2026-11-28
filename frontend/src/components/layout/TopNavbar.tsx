"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, ChevronDown, Menu, Sun, Moon } from "lucide-react";
import { useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { Button } from "@/components/common/Button";

interface TopNavbarProps {
  onMenuClick: () => void;
}

export default function TopNavbar({ onMenuClick }: TopNavbarProps) {
  const { user, notifications, markNotificationRead } = useStore();
  const { theme, toggle, mounted: themeMounted } = useTheme();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const logout = async () => { const { authClient } = await import("@/lib/auth-client"); await authClient.signOut(); router.push("/login"); };
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-4">
      <button className="lg:hidden text-[#142B50]" onClick={onMenuClick}>
        <Menu size={22} />
      </button>

      <div className="flex-1">
        <h1 className="text-lg font-bold text-[#142B50]">Welcome back, {mounted ? user.name : ""}! 👋</h1>
        <p className="text-xs text-gray-500">Ready to plan your next adventure?</p>
      </div>
      <div className="ml-auto flex items-center gap-3">
        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="p-2 rounded-lg hover:bg-[#F5F7FC] text-[#142B50]"
        >
          {themeMounted && theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="relative">
          <button onClick={() => setShowNotif(!showNotif)} className="relative p-2 rounded-lg hover:bg-[#F5F7FC]">
            <Bell size={20} className="text-[#142B50]" />
            {unread > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />}
          </button>
          {showNotif && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-50">
              <div className="p-3 border-b border-gray-100 font-semibold text-[#142B50]">Notifications</div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} onClick={() => markNotificationRead(n.id)} className={`p-3 border-b border-gray-50 cursor-pointer hover:bg-[#F5F7FC] ${n.read ? "opacity-60" : ""}`}>
                    <p className="text-sm font-medium text-[#142B50]">{n.title}</p>
                    <p className="text-xs text-gray-500">{n.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <Link href="/planner">
          <Button size="sm" variant="accent">Plan Your Trip</Button>
        </Link>
        <div className="relative">
          <button onClick={() => setShowProfile(!showProfile)} className="flex items-center gap-2 p-1 rounded-lg hover:bg-[#F5F7FC]">
            <img
              src={mounted && user.gender === "female" ? "/avatars/female.svg" : mounted && user.gender === "male" ? "/avatars/male.svg" : user.avatar}
              alt={mounted ? user.name : ""}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="hidden md:block text-sm font-medium text-[#142B50]">{mounted ? user.name : ""}</span>
            <ChevronDown size={16} className="text-gray-400" />
          </button>
          {showProfile && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 z-50">
              <LinkItem href="/profile" label="My Profile" />
              <LinkItem href="/trips" label="My Trips" />
              <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function LinkItem({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="block px-4 py-2 text-sm text-[#142B50] hover:bg-[#F5F7FC]">
      {label}
    </Link>
  );
}
