"use client";
import React from "react";
import { useParams } from "next/navigation";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useStore } from "@/lib/store";
import Link from "next/link";

export default function TripDetailPage() {
  const params = useParams();
  const { trips } = useStore();
  const trip = trips.find((t) => t.id === params?.id) || trips[0];
  if (!trip) return <p className="text-gray-500">Trip not found.</p>;

  let itinerary: any = null;
  try { itinerary = trip.itinerary ? JSON.parse(trip.itinerary) : null; } catch { itinerary = null; }

  return (
    <div className="space-y-6">
      <Link href="/trips" className="text-sm text-[#2563EB]">← Back to trips</Link>
      <Card className="overflow-hidden p-0">
        <img src={trip.image} alt={trip.destination} className="w-full h-48 object-cover" />
        <div className="p-5">
          <h1 className="text-2xl font-bold text-[#142B50]">{trip.name}</h1>
          <p className="text-gray-500 mt-1">{trip.startDate} → {trip.endDate} • {trip.travelers} travelers</p>
          <p className="text-sm text-gray-600 mt-2">Budget: ${trip.budget} • Spent: ${trip.spent || 0}</p>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h2 className="font-bold text-[#142B50] mb-2">Accommodation</h2>
          <p className="text-sm text-gray-600">{trip.accommodation || "Hotel (demo)"}</p>
        </Card>
        <Card>
          <h2 className="font-bold text-[#142B50] mb-2">Transportation</h2>
          <p className="text-sm text-gray-600">{trip.transportation || "Flight (demo)"}</p>
        </Card>
      </div>

      <Card>
        <h2 className="font-bold text-[#142B50] mb-2">Travel Documents</h2>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
          {(trip.documents || ["Passport", "Visa", "Flight tickets"]).map((d) => <li key={d}>{d}</li>)}
        </ul>
      </Card>

      {itinerary && (
        <Card>
          <h2 className="font-bold text-[#142B50] mb-3">Day-wise Itinerary</h2>
          <div className="space-y-3">
            {itinerary.days?.map((d: any) => (
              <div key={d.day} className="border-l-4 border-[#2563EB] pl-4">
                <h3 className="font-semibold text-[#142B50]">Day {d.day}: {d.title}</h3>
                <p className="text-sm text-gray-600">{d.activities?.join(", ")}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="flex gap-2 flex-wrap">
        <Button onClick={() => window.print()}>Download Itinerary</Button>
        <Button variant="secondary" onClick={() => alert("Edit mode (demo)")}>Edit Trip</Button>
      </div>
    </div>
  );
}
