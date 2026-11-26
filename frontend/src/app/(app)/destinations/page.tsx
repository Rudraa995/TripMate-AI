"use client";
import React, { useState } from "react";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import SearchBar from "@/components/common/SearchBar";
import { useStore } from "@/lib/store";
import { destinations as allDest } from "@/lib/mockData";
import Link from "next/link";
import { Filter, Heart } from "lucide-react";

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
    <div className="space-y-6">
      <div className="relative rounded-2xl overflow-hidden h-56">
        <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200" alt="hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
          <h1 className="text-3xl font-bold text-black">Explore the World, One Destination at a Time.</h1>
          <div className="mt-4 w-full max-w-md">
            <SearchBar value={search} onChange={setSearch} placeholder="Search destinations..." />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`px-3 py-1.5 rounded-full text-sm ${category === c ? "bg-[#2563EB] text-white" : "bg-white text-[#142B50] border border-gray-200"}`}>
            {c}
          </button>
        ))}
        <select value={country} onChange={(e) => setCountry(e.target.value)} className="px-3 py-1.5 rounded-full text-sm border border-gray-200 bg-white">
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((d) => (
          <Card key={d.id} hover className="overflow-hidden p-0">
            <div className="relative">
              <img src={d.image} alt={d.name} className="w-full h-44 object-cover" />
              <button onClick={() => toggleWishlist(d.id)} className="absolute top-2 right-2 bg-white/80 rounded-full p-1.5">
                <Heart size={16} className={wishlist.includes(d.id) ? "fill-red-500 text-red-500" : "text-gray-400"} />
              </button>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#142B50]">{d.name}</h3>
                <span className="text-sm text-yellow-500">★ {d.rating}</span>
              </div>
              <p className="text-xs text-gray-500">{d.country}</p>
              <p className="text-sm text-gray-600 mt-1">Best time: {d.bestTime}</p>
              <p className="text-sm text-gray-600">Est. budget: ${d.budget}</p>
              <Link href={`/destinations/${d.id}`}><Button size="sm" className="mt-3">View Details</Button></Link>
            </div>
          </Card>
        ))}
      </div>
      {filtered.length === 0 && <p className="text-center text-gray-500 py-8">No destinations found.</p>}
    </div>
  );
}

