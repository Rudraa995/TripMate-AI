"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import Link from "next/link";
import { Trash2, Copy, Share2, CheckCircle } from "lucide-react";
import TiltedCard from "@/components/reactbits/Components/TiltedCard/TiltedCard";
import ClickSpark from "@/components/reactbits/Animations/ClickSpark/ClickSpark";
import Aurora from "@/components/reactbits/Backgrounds/Aurora/Aurora";
import FadeContent from "@/components/reactbits/Animations/FadeContent/FadeContent";

const LazyAurora = dynamic(() => import("@/components/reactbits/Backgrounds/Aurora/Aurora"), { ssr: false });

const tabs = ["Upcoming", "Ongoing", "Completed", "Wishlist"] as const;

export default function TripsPage() {
  const { trips, deleteTrip, duplicateTrip, updateTrip } = useStore();
  const { theme } = useTheme();
  const [tab, setTab] = useState<typeof tabs[number]>("Upcoming");

  const statusMap: Record<string, string> = { Upcoming: "upcoming", Ongoing: "ongoing", Completed: "completed", Wishlist: "wishlist" };
  const filtered = trips.filter((t) => t.status === statusMap[tab]);

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
        <LazyAurora colorStops={["#2563EB", "#FFB938", "#142B50"]} amplitude={0.8} blend={0.5} speed={0.3} />
      </div>
      <div className="relative z-0 space-y-6">
        <h1 className="text-2xl font-bold text-[#142B50] dark:text-white">My Trips</h1>
        <div className="flex gap-2 border-b border-gray-200 dark:border-white/10">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${tab === t ? "border-b-2 border-[#2563EB] text-[#2563EB]" : "text-gray-500 hover:text-[#142B50] dark:hover:text-white"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.length === 0 && (
            <FadeContent blur duration={500}>
              <div className="col-span-full text-center py-16">
                <p className="text-gray-500">No trips in this category.</p>
                <p className="text-sm text-gray-400 mt-1">Start planning your next adventure!</p>
              </div>
            </FadeContent>
          )}
          {filtered.map((t) => (
            <TiltedCard
              key={t.id}
              imageSrc={t.image}
              altText={t.destination}
              containerHeight="260px"
              containerWidth="100%"
              imageHeight="260px"
              imageWidth="100%"
              rotateAmplitude={8}
              scaleOnHover={1.03}
              glare={0.2}
              radius={16}
              displayOverlayContent
              overlayContent={
                <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/75 via-black/25 to-transparent rounded-2xl">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-white">{t.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${t.status === "upcoming" ? "bg-[#2563EB]/80" : t.status === "completed" ? "bg-green-500/80" : "bg-gray-500/80"} text-white`}>
                      {t.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-200">{t.startDate} → {t.endDate}</p>
                  <p className="text-xs text-gray-300 mt-1">{t.travelers} travelers • ${t.budget}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Link href={`/trips/${t.id}`}><Button size="sm">View</Button></Link>
                    <Button size="sm" variant="ghost" onClick={() => duplicateTrip(t.id)}><Copy size={14} /></Button>
                    <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(window.location.origin + `/trips/${t.id}`); alert("Link copied!"); }}><Share2 size={14} /></Button>
                    <Button size="sm" variant="ghost" onClick={() => updateTrip(t.id, { status: "completed" })}><CheckCircle size={14} /></Button>
                    <ClickSpark sparkColor="#ef4444" sparkCount={8}>
                      <Button size="sm" variant="danger" onClick={() => { if (confirm("Delete this trip?")) deleteTrip(t.id); }}><Trash2 size={14} /></Button>
                    </ClickSpark>
                  </div>
                </div>
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
