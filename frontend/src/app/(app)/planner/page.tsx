"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import Input from "@/components/common/Input";
import Select from "@/components/common/Select";
import { useStore } from "@/lib/store";
import { Calendar, Users, Wallet, Plane, Hotel, Utensils, MapPin } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const travelTypes = ["Adventure", "Relaxation", "Family", "Romantic", "Nature", "Historical", "Food exploration"];

export default function PlannerPage() {
  const { addTrip } = useStore();
  const [form, setForm] = useState({
    destination: "", origin: "", depart: "", returnDate: "", travelers: "2", budget: "", type: "Adventure", transport: "Flight",
  });
  const [itinerary, setItinerary] = useState<string>("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!form.destination) return;
    setLoading(true);
    setError("");
    setItinerary("");
    const message = `Plan a ${form.depart && form.returnDate ? "trip" : "trip"} to ${form.destination} from ${form.origin || "my location"}${form.depart ? ` departing ${form.depart}` : ""}${form.returnDate ? ` returning ${form.returnDate}` : ""} for ${form.travelers} travelers with a total budget of ${form.budget || "flexible"} ${form.type} travel type, transportation preference ${form.transport}. Include day-wise itinerary, places to visit, activities, restaurants, and transportation.`;
    try {
      const response = await fetch("/api/travel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const txt = await response.text();
      let data: any = null;
      try { data = txt ? JSON.parse(txt) : null; } catch { data = null; }
      if (!response.ok || !data || !data.success) {
        throw new Error((data && data.error) || txt || "Failed to generate plan.");
      }
      setItinerary(data.answer);
    } catch (e: any) {
      setError(e.message || "Failed to generate plan.");
    } finally {
      setLoading(false);
    }
  };

  const saveTrip = () => {
    if (!itinerary) return;
    addTrip({
      id: `t_${Date.now()}`,
      name: `${form.destination} Trip`,
      destination: form.destination,
      country: "",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
      startDate: form.depart || new Date().toISOString().slice(0, 10),
      endDate: form.returnDate || new Date().toISOString().slice(0, 10),
      travelers: parseInt(form.travelers) || 1,
      budget: parseFloat(form.budget) || 0,
      status: "upcoming",
      itinerary,
    });
    alert("Trip saved to My Trips!");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#142B50]">AI Trip Planner</h1>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Destination" value={form.destination} onChange={(v) => setForm({ ...form, destination: v })} />
            <Input label="Starting Location" value={form.origin} onChange={(v) => setForm({ ...form, origin: v })} />
            <Input label="Departure Date" type="date" value={form.depart} onChange={(v) => setForm({ ...form, depart: v })} />
            <Input label="Return Date" type="date" value={form.returnDate} onChange={(v) => setForm({ ...form, returnDate: v })} />
            <Input label="Travelers" type="number" value={form.travelers} onChange={(v) => setForm({ ...form, travelers: v })} />
            <Input label="Total Budget ($)" type="number" value={form.budget} onChange={(v) => setForm({ ...form, budget: v })} />
            <Select label="Travel Type" value={form.type} onChange={(v) => setForm({ ...form, type: v })} options={travelTypes} />
            <Select label="Transportation" value={form.transport} onChange={(v) => setForm({ ...form, transport: v })} options={["Flight", "Train", "Bus", "Car"]} />
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={generate} disabled={loading} className="w-auto">
              {loading ? "Generating..." : "Generate Itinerary"}
            </Button>
          </div>
        </Card>
      </motion.div>

      {error && <p className="text-red-500 text-sm">{error}</p>}
      {itinerary && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card>
            <div className="flex gap-2 mb-3 flex-wrap">
              <Button size="sm" onClick={saveTrip}>Save Trip</Button>
              <Button size="sm" variant="secondary" onClick={generate} disabled={loading}>{loading ? "Regenerating..." : "Regenerate"}</Button>
              <Button size="sm" variant="ghost" onClick={() => window.print()}>Download PDF</Button>
            </div>
            <div className="prose prose-sm max-w-none text-[#142B50]">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{itinerary}</ReactMarkdown>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}


