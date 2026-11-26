"use client";
import React from "react";
import { useParams } from "next/navigation";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { destinations } from "@/lib/mockData";
import Link from "next/link";

export default function DestinationDetailPage() {
  const params = useParams();
  const dest = destinations.find((d) => d.id === params?.id) || destinations[0];

  return (
    <div className="space-y-6">
      <Link href="/destinations" className="text-sm text-[#2563EB]">← Back to destinations</Link>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <img src={dest.image} alt={dest.name} className="w-full h-64 object-cover rounded-2xl" />
          <Card>
            <h1 className="text-2xl font-bold text-[#142B50]">{dest.name}, {dest.country}</h1>
            <p className="text-gray-600 mt-2">{dest.description}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div><span className="font-medium text-[#142B50]">Rating:</span> ★ {dest.rating}</div>
              <div><span className="font-medium text-[#142B50]">Best time:</span> {dest.bestTime}</div>
              <div><span className="font-medium text-[#142B50]">Est. budget:</span> ${dest.budget}</div>
              <div><span className="font-medium text-[#142B50]">Category:</span> {dest.category}</div>
            </div>
          </Card>
          <Card>
            <h2 className="font-bold text-[#142B50] mb-2">Popular Attractions</h2>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              {dest.attractions?.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </Card>
          <Card>
            <h2 className="font-bold text-[#142B50] mb-2">Recommended Restaurants</h2>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              {dest.restaurants?.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </Card>
          <Card>
            <h2 className="font-bold text-[#142B50] mb-2">Travel Tips</h2>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              {dest.tips?.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <h2 className="font-bold text-[#142B50] mb-2">Weather (Demo)</h2>
            <p className="text-sm text-gray-600">22°C, Partly Cloudy</p>
            <p className="text-xs text-gray-400 mt-1">Sample data</p>
          </Card>
          <Card>
            <h2 className="font-bold text-[#142B50] mb-2">Plan a Trip</h2>
            <p className="text-sm text-gray-600 mb-3">Ready to visit {dest.name}?</p>
            <Link href="/planner"><Button className="w-full">Plan a Trip</Button></Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
