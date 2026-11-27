"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import SearchBar from "@/components/common/SearchBar";
import { useStore } from "@/lib/store";
import { destinations as allDest } from "@/lib/mockData";
import Link from "next/link";
import { Filter, Heart } from "lucide-react";
import TiltedCard from "@/components/reactbits/Components/TiltedCard/TiltedCard";
import ClickSpark from "@/components/reactbits/Animations/ClickSpark/ClickSpark";
import ScrollReveal from "@/components/reactbits/TextAnimations/ScrollReveal/ScrollReveal";
import Aurora from "@/components/reactbits/Backgrounds/Aurora/Aurora";

const LazyAurora = dynamic(() => import("@/components/reactbits/Backgrounds/Aurora/Aurora"), { ssr: false });

const categories = ["All", "Beaches", "Mountains", "Cities", "Nature", "Historical", "Adventure", "Religious", "Desert"];

export default function DestinationsPage() {
  const { toggleWishlist, wishlist } = useStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [country, setCountry] = useState("All");

  const countries = ["All", ...Array.from(new Set(allDest.map((d) => d.country)))];

  const filtered = allDest.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.country.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || d.category === category;
    const matchCountry = country === "All" || d.country === country;
    return matchSearch && matchCat && matchCountry;
  });

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
        <LazyAurora colorStops={["#2563EB", "#FFB938", "#142B50"]} amplitude={0.8} blend={0.5} speed={0.3} />
      </div>
      <div className="relative z-0 space-y-6">
        <div className="relative rounded-2xl overflow-hidden h-56">
          <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200" alt="hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
            <h1 className="text-3xl font-bold text-white">Explore the World, One Destination at a Time.</h1>
            <div className="mt-4 w-full max-w-md">
              <SearchBar value={search} onChange={setSearch} placeholder="Search destinations..." />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <motion.button
              key={c}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-full text-sm ${category === c ? "bg-[#2563EB] text-white" : "bg-white dark:bg-[#1e293b] text-[#142B50] dark:text-white border border-gray-200 dark:border-white/10"}`}
            >
              {c}
            </motion.button>
          ))}
          <select value={country} onChange={(e) => setCountry(e.target.value)} className="px-3 py-1.5 rounded-full text-sm border border-gray-200 dark:border-white/10 bg-white dark:bg-[#1e293b] text-[#142B50] dark:text-white">
            {countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <ScrollReveal containerClassName="mb-3" textClassName="!text-lg font-bold text-[#142B50] dark:text-white">Popular Destinations</ScrollReveal>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {filtered.map((d) => (
            <div key={d.id} className="break-inside-avoid mb-6">
              <TiltedCard
                imageSrc={d.image}
                altText={d.name}
                containerHeight="280px"
                containerWidth="100%"
                imageHeight="280px"
                imageWidth="100%"
                rotateAmplitude={8}
                scaleOnHover={1.02}
                glare={0.2}
                radius={16}
                displayOverlayContent
                overlayContent={
                  <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/70 via-black/20 to-transparent rounded-2xl">
                    <ClickSpark sparkColor="#ef4444" sparkCount={8}>
                      <button
                        onClick={() => toggleWishlist(d.id)}
                        className="absolute top-3 right-3 bg-white/90 rounded-full p-1.5"
                      >
                        <Heart size={16} className={wishlist.includes(d.id) ? "fill-red-500 text-red-500" : "text-gray-400"} />
                      </button>
                    </ClickSpark>
                    <h3 className="font-semibold text-white text-lg">{d.name}</h3>
                    <p className="text-xs text-gray-200">{d.country}</p>
                    <p className="text-sm text-gray-200 mt-1">Best time: {d.bestTime}</p>
                    <p className="text-sm text-gray-200">Est. budget: ${d.budget}</p>
                    <Link href={`/destinations/${d.id}`}><Button size="sm" variant="secondary" className="mt-3 w-full">View Details</Button></Link>
                  </div>
                }
              />
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center text-gray-500 py-8">No destinations found.</p>}
      </div>
    </div>
  );
}
