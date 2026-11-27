"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import Badge from "@/components/common/Badge";
import { useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { destinations } from "@/lib/mockData";
import { Map, Plane, Wallet, Flame, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from "recharts";


import CountUp from "@/components/reactbits/TextAnimations/CountUp/CountUp";
import SpotlightCard from "@/components/reactbits/Components/SpotlightCard/SpotlightCard";
import TiltedCard from "@/components/reactbits/Components/TiltedCard/TiltedCard";

import ScrollReveal from "@/components/reactbits/TextAnimations/ScrollReveal/ScrollReveal";

const LazyAurora = dynamic(() => import("@/components/reactbits/Backgrounds/Aurora/Aurora"), { ssr: false });

const COLORS = ["#2563EB", "#FFB938", "#142B50", "#94a3b8"];

export default function DashboardPage() {
  const { trips: allTrips, expenses, user } = useStore();
  const { theme } = useTheme();

  const upcoming = allTrips.filter((t) => t.status === "upcoming").slice(0, 3);

  const totalBudget = allTrips.reduce((s, t) => s + t.budget, 0);
  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = totalBudget - totalSpent;

  const expenseByCat = ["Accommodation", "Food", "Transportation", "Activities", "Shopping", "Other"].map((c) => ({
    name: c,
    value: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0),
  })).filter((x) => x.value > 0);

  const stats = [
    { label: "Total Trips", value: user.totalTrips, icon: <Map size={20} className="text-[#2563EB]" />, change: "+2 this month", numeric: true },
    { label: "Visited Places", value: user.placesVisited, icon: <Plane size={20} className="text-[#2563EB]" />, change: "+3 new", numeric: true },
    { label: "Travel Spent", value: totalSpent, icon: <Wallet size={20} className="text-[#2563EB]" />, change: "This year", numeric: true, prefix: "$" },
    { label: "Travel Streak", value: 0, display: "12 days", icon: <Flame size={20} className="text-[#FFB938]" />, change: "Keep going!", numeric: false },
  ];

  const spotlightTheme = theme === "dark" ? "dark" : "light";

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-40 dark:opacity-50 pointer-events-none">
        <Suspense fallback={null}>
          <LazyAurora
            colorStops={["#2563EB", "#FFB938", "#142B50"]}
            amplitude={1.0}
            blend={0.5}
            speed={0.4}
          />
        </Suspense>
      </div>

      <div className="relative z-0 max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <SpotlightCard key={s.label} theme={spotlightTheme} spotlightColor={theme === "dark" ? "#60a5fa" : "#2563EB"} className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-2xl font-bold text-[#142B50] dark:text-white mt-1">
                    {s.numeric ? (
                      <CountUp to={s.value as number} prefix={s.prefix || ""} duration={1.4} />
                    ) : (
                      s.display
                    )}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{s.change}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#F5F7FC] dark:bg-[#0f172a] flex items-center justify-center">
                  {s.icon}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Upcoming Trips */}
        <div>
          <ScrollReveal containerClassName="mb-3" textClassName="!text-lg font-bold text-[#142B50] dark:text-white">Upcoming Trips</ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcoming.length === 0 && <p className="text-gray-500 text-sm">No upcoming trips.</p>}
            {upcoming.map((t) => (
              <TiltedCard
                key={t.id}
                imageSrc={t.image}
                altText={t.destination}
                containerHeight="260px"
                containerWidth="100%"
                imageHeight="260px"
                imageWidth="100%"
                rotateAmplitude={10}
                scaleOnHover={1.03}
                glare={0.25}
                radius={16}
                displayOverlayContent
                overlayContent={
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent rounded-b-2xl">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-white">{t.name}</h3>
                      <Badge variant="outline" className="bg-white/20 text-white border-white/30">{t.travelers} travelers</Badge>
                    </div>
                    <p className="text-sm text-gray-200">{t.startDate} → {t.endDate}</p>
                    <Link href={`/trips/${t.id}`}><Button size="sm" className="mt-3 w-full">View Details</Button></Link>
                  </div>
                }
              />
            ))}
          </div>
        </div>

        {/* Popular Destinations */}
        <div>
          <ScrollReveal containerClassName="mb-3" textClassName="!text-lg font-bold text-[#142B50] dark:text-white">Popular Destinations</ScrollReveal>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {destinations.slice(0, 6).map((d) => (
              <div key={d.id} className="break-inside-avoid mb-6">
                <Card className="overflow-hidden p-0 hover:shadow-xl transition-shadow">
                  <div className="relative group">
                    <img src={d.image} alt={d.name} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300" />
                    <button className="absolute top-2 right-2 bg-white/90 rounded-full p-1.5 text-red-500 shadow-sm hover:bg-white transition-colors">
                      <Heart size={16} />
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-semibold text-[#142B50] dark:text-white">{d.name}</h3>
                      <Badge variant="secondary">{d.rating}</Badge>
                    </div>
                    <p className="text-xs text-gray-500">{d.country}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Est. budget: ${d.budget}</p>
                    <Link href={`/destinations/${d.id}`}><Button size="sm" variant="outline" className="mt-3 w-full">Explore</Button></Link>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Overview + Recent Itineraries */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/70 border-white/20 dark:border-white/10">
            <ScrollReveal containerClassName="mb-3" textClassName="!text-lg font-bold text-[#142B50] dark:text-white">Budget Overview</ScrollReveal>
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <p className="text-sm text-gray-500">Total Budget</p>
                <p className="text-xl font-bold text-[#142B50] dark:text-white">${totalBudget}</p>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500">Spent</p>
                <p className="text-xl font-bold text-[#2563EB]">${totalSpent}</p>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500">Remaining</p>
                <p className="text-xl font-bold text-green-600">${remaining}</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div className="bg-[#2563EB] h-3 rounded-full" style={{ width: `${Math.min(100, (totalSpent / totalBudget) * 100)}%` }} />
            </div>
            <div className="h-48 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={expenseByCat} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label>
                    {expenseByCat.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/70 border-white/20 dark:border-white/10">
            <ScrollReveal containerClassName="mb-3" textClassName="!text-lg font-bold text-[#142B50] dark:text-white">Recent Itineraries</ScrollReveal>
            <div className="space-y-3">
              {allTrips.slice(0, 3).map((t) => (
                <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg bg-[#F5F7FC] dark:bg-[#0f172a] hover:bg-white dark:hover:bg-[#1e293b] transition-colors">
                  <img src={t.image} alt={t.destination} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-medium text-[#142B50] dark:text-white">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.startDate} → {t.endDate}</p>
                  </div>
                  <Link href={`/trips/${t.id}`}><Button size="sm" variant="ghost">View</Button></Link>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
