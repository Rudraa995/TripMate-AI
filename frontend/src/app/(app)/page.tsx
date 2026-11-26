"use client";
import React from "react";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import Badge from "@/components/common/Badge";
import { useStore } from "@/lib/store";
import { destinations, trips } from "@/lib/mockData";
import { Map, Plane, Wallet, Flame, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from "recharts";

const COLORS = ["#2563EB", "#FFB938", "#142B50", "#94a3b8"];

export default function DashboardPage() {
  const { trips: allTrips, expenses, user } = useStore();

  const upcoming = allTrips.filter((t) => t.status === "upcoming").slice(0, 3);

  const totalBudget = allTrips.reduce((s, t) => s + t.budget, 0);
  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = totalBudget - totalSpent;

  const expenseByCat = ["Accommodation", "Food", "Transportation", "Activities", "Shopping", "Other"].map((c) => ({
    name: c,
    value: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0),
  })).filter((x) => x.value > 0);

  const stats = [
    { label: "Total Trips", value: user.totalTrips, icon: <Map size={20} className="text-[#2563EB]" />, change: "+2 this month" },
    { label: "Visited Places", value: user.placesVisited, icon: <Plane size={20} className="text-[#2563EB]" />, change: "+3 new" },
    { label: "Travel Spent", value: `$${totalSpent}`, icon: <Wallet size={20} className="text-[#2563EB]" />, change: "This year" },
    { label: "Travel Streak", value: "12 days", icon: <Flame size={20} className="text-[#FFB938]" />, change: "Keep going!" },
  ];

  return (
    <div className="space-y-6">
      {/* Profile welcome */}
      <Card className="flex items-center gap-4">
        <img
          src={user.gender === "female" ? "/avatars/female.svg" : user.gender === "male" ? "/avatars/male.svg" : user.avatar}
          alt={user.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-white shadow"
        />
        <div className="flex-1">
          <h2 className="text-lg font-bold text-[#142B50]">Welcome back, {user.name}! 👋</h2>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
        <Link href="/profile"><Button size="sm" variant="outline">View Profile</Button></Link>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} hover>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-[#142B50] mt-1">{s.value}</p>
                <p className="text-xs text-gray-400 mt-1">{s.change}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#F5F7FC] flex items-center justify-center">
                {s.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Upcoming Trips */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-[#142B50]">Upcoming Trips</h2>
          <Link href="/trips" className="text-sm text-[#2563EB] flex items-center gap-1">View all <ArrowRight size={14} /></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {upcoming.length === 0 && <p className="text-gray-500 text-sm">No upcoming trips.</p>}
          {upcoming.map((t) => (
            <Card key={t.id} hover className="overflow-hidden p-0">
              <img src={t.image} alt={t.destination} className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-[#142B50]">{t.name}</h3>
                  <Badge variant="outline">{t.travelers} travelers</Badge>
                </div>
                <p className="text-sm text-gray-500">{t.startDate} → {t.endDate}</p>
                <Link href={`/trips/${t.id}`}><Button size="sm" className="mt-3 w-full">View Details</Button></Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Popular Destinations */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-[#142B50]">Popular Destinations</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {destinations.slice(0, 6).map((d) => (
            <Card key={d.id} hover className="overflow-hidden p-0">
              <div className="relative group">
                <img src={d.image} alt={d.name} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300" />
                <button className="absolute top-2 right-2 bg-white/90 rounded-full p-1.5 text-red-500 shadow-sm hover:bg-white transition-colors">
                  <Heart size={16} />
                </button>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-[#142B50]">{d.name}</h3>
                  <Badge variant="secondary">{d.rating}</Badge>
                </div>
                <p className="text-xs text-gray-500">{d.country}</p>
                <p className="text-sm text-gray-600 mt-1">Est. budget: ${d.budget}</p>
                <Link href={`/destinations/${d.id}`}><Button size="sm" variant="outline" className="mt-3 w-full">Explore</Button></Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Budget Overview + Recent Itineraries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h2 className="text-lg font-bold text-[#142B50] mb-3">Budget Overview</h2>
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <p className="text-sm text-gray-500">Total Budget</p>
              <p className="text-xl font-bold text-[#142B50]">${totalBudget}</p>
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
          <div className="w-full bg-gray-200 rounded-full h-3">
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

        <Card>
          <h2 className="text-lg font-bold text-[#142B50] mb-3">Recent Itineraries</h2>
          <div className="space-y-3">
            {allTrips.slice(0, 3).map((t) => (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg bg-[#F5F7FC] hover:bg-white transition-colors">
                <img src={t.image} alt={t.destination} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-[#142B50]">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.startDate} → {t.endDate}</p>
                </div>
                <Link href={`/trips/${t.id}`}><Button size="sm" variant="ghost">View</Button></Link>
              </div>
            ))}
          </div>
        </Card>
      </div>

    </div>
  );
}
