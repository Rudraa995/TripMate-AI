"use client";
import React, { useState } from "react";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useStore } from "@/lib/store";
import Link from "next/link";
import { Trash2, Copy, Share2, Download, CheckCircle } from "lucide-react";

const tabs = ["Upcoming", "Ongoing", "Completed", "Wishlist"] as const;

export default function TripsPage() {
  const { trips, deleteTrip, duplicateTrip, updateTrip } = useStore();
  const [tab, setTab] = useState<typeof tabs[number]>("Upcoming");

  const statusMap: Record<string, string> = { Upcoming: "upcoming", Ongoing: "ongoing", Completed: "completed", Wishlist: "wishlist" };
  const filtered = trips.filter((t) => t.status === statusMap[tab]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#142B50]">My Trips</h1>
      <div className="flex gap-2 border-b border-gray-200">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium ${tab === t ? "border-b-2 border-[#2563EB] text-[#2563EB]" : "text-gray-500"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 && <p className="text-gray-500">No trips in this category.</p>}
        {filtered.map((t) => (
          <Card key={t.id} hover className="overflow-hidden p-0">
            <img src={t.image} alt={t.destination} className="w-full h-36 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-[#142B50]">{t.name}</h3>
              <p className="text-sm text-gray-500">{t.startDate} → {t.endDate}</p>
              <p className="text-xs text-gray-400 mt-1">{t.travelers} travelers • ${t.budget}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Link href={`/trips/${t.id}`}><Button size="sm">View</Button></Link>
                <Button size="sm" variant="ghost" onClick={() => duplicateTrip(t.id)}><Copy size={14} /></Button>
                <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(window.location.origin + `/trips/${t.id}`); alert("Link copied!"); }}><Share2 size={14} /></Button>
                <Button size="sm" variant="ghost" onClick={() => updateTrip(t.id, { status: "completed" })}><CheckCircle size={14} /></Button>
                <Button size="sm" variant="danger" onClick={() => { if (confirm("Delete this trip?")) deleteTrip(t.id); }}><Trash2 size={14} /></Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

