"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { User } from "@/types";
import CountUp from "@/components/reactbits/TextAnimations/CountUp/CountUp";
import GradientText from "@/components/reactbits/TextAnimations/GradientText/GradientText";
import Aurora from "@/components/reactbits/Backgrounds/Aurora/Aurora";

const LazyAurora = dynamic(() => import("@/components/reactbits/Backgrounds/Aurora/Aurora"), { ssr: false });

export default function ProfilePage() {
  const { user, updateUser } = useStore();
  const { theme } = useTheme();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<User>(user);

  const save = () => { updateUser(form); setEditing(false); };

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
        <LazyAurora colorStops={["#2563EB", "#FFB938", "#142B50"]} amplitude={0.8} blend={0.5} speed={0.3} />
      </div>
      <div className="relative z-0 space-y-6">
        <h1 className="text-2xl font-bold text-[#142B50] dark:text-white">My Profile</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="text-center backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
            <img
              src={user.gender === "female" ? "/avatars/female.svg" : user.gender === "male" ? "/avatars/male.svg" : user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-white shadow"
            />
            <h2 className="mt-3 font-bold text-xl">
              <GradientText colors={["#2563EB", "#FFB938", "#142B50"]} animationSpeed={4}>
                {user.name}
              </GradientText>
            </h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-sm text-gray-500">{user.country}</p>
            <Button className="mt-4" onClick={() => setEditing(true)}>Edit Profile</Button>
          </Card>

          <Card className="lg:col-span-2 backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
            <h2 className="font-bold text-[#142B50] dark:text-white mb-3">Travel Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Stat label="Total Trips" value={user.totalTrips} />
              <Stat label="Places Visited" value={user.placesVisited} />
              <Stat label="Countries" value={user.countriesExplored} />
              <Stat label="Completed" value={user.completedTrips} />
            </div>
          </Card>
        </div>

        <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
          <h2 className="font-bold text-[#142B50] dark:text-white mb-3">Travel Preferences</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div><span className="font-medium text-[#142B50] dark:text-white">Favorite Destinations:</span> {user.preferences.favoriteDestinations.join(", ")}</div>
            <div><span className="font-medium text-[#142B50] dark:text-white">Travel Type:</span> {user.preferences.travelType}</div>
            <div><span className="font-medium text-[#142B50] dark:text-white">Budget:</span> {user.preferences.budgetPreference}</div>
            <div><span className="font-medium text-[#142B50] dark:text-white">Transport:</span> {user.preferences.transportation}</div>
            <div><span className="font-medium text-[#142B50] dark:text-white">Accommodation:</span> {user.preferences.accommodation}</div>
          </div>
        </Card>

        <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
          <h2 className="font-bold text-[#142B50] dark:text-white mb-3">Profile Settings</h2>
          <div className="space-y-2 text-sm">
            {["Personal Information", "Travel Preferences", "Notifications", "Privacy Settings", "Account Settings"].map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-3 bg-[#F5F7FC] dark:bg-[#0f172a] rounded-lg text-gray-600 dark:text-gray-300"
              >
                {s}
              </motion.div>
            ))}
          </div>
          <Button variant="danger" className="mt-4" onClick={async () => { const { authClient } = await import("@/lib/auth-client"); await authClient.signOut(); window.location.href = "/login"; }}>Logout</Button>
        </Card>

        {editing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="bg-white dark:bg-[#1e293b] rounded-2xl p-5 w-full max-w-md space-y-3">
              <h3 className="font-bold text-[#142B50] dark:text-white">Edit Profile</h3>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white" placeholder="Name" />
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white" placeholder="Email" />
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white" placeholder="Phone" />
              <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white" placeholder="Country" />
              <div className="flex gap-3">
                <button type="button" onClick={() => setForm({ ...form, gender: "male" })} className={`flex-1 py-2 rounded-lg border text-sm font-medium ${form.gender === "male" ? "bg-[#2563EB] text-white border-[#2563EB]" : "bg-white dark:bg-[#0f172a] text-[#142B50] dark:text-white border-gray-200 dark:border-white/10"}`}>Male</button>
                <button type="button" onClick={() => setForm({ ...form, gender: "female" })} className={`flex-1 py-2 rounded-lg border text-sm font-medium ${form.gender === "female" ? "bg-[#FFB938] text-[#142B50] border-[#FFB938]" : "bg-white dark:bg-[#0f172a] text-[#142B50] dark:text-white border-gray-200 dark:border-white/10"}`}>Female</button>
              </div>
              <div className="flex gap-2">
                <Button onClick={save}>Save</Button>
                <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-[#F5F7FC] dark:bg-[#0f172a] rounded-lg p-3 text-center">
      <p className="text-2xl font-bold text-[#142B50] dark:text-white"><CountUp to={value} duration={1.2} /></p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}
