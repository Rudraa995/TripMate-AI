"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import Input from "@/components/common/Input";
import Select from "@/components/common/Select";
import { useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { Calendar, Users, Wallet, Plane, Hotel, Utensils, MapPin } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SpotlightCard from "@/components/reactbits/Components/SpotlightCard/SpotlightCard";
import FadeContent from "@/components/reactbits/Animations/FadeContent/FadeContent";
import Stepper, { Step } from "@/components/reactbits/Components/Stepper/Stepper";
import Aurora from "@/components/reactbits/Backgrounds/Aurora/Aurora";

const LazyAurora = dynamic(() => import("@/components/reactbits/Backgrounds/Aurora/Aurora"), { ssr: false });

const travelTypes = ["Adventure", "Relaxation", "Family", "Romantic", "Nature", "Historical", "Food exploration"];

export default function PlannerPage() {
  const { addTrip } = useStore();
  const { theme } = useTheme();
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
    const message = `Plan a trip to ${form.destination} from ${form.origin || "my location"}${form.depart ? ` departing ${form.depart}` : ""}${form.returnDate ? ` returning ${form.returnDate}` : ""} for ${form.travelers} travelers with a total budget of ${form.budget || "flexible"} ${form.type} travel type, transportation preference ${form.transport}. Include day-wise itinerary, places to visit, activities, restaurants, and transportation.`;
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
    <div className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
        <LazyAurora colorStops={["#2563EB", "#FFB938", "#142B50"]} amplitude={0.8} blend={0.5} speed={0.3} />
      </div>
      <div className="relative z-0 max-w-5xl mx-auto px-4 md:px-6 py-6 space-y-6">
        <h1 className="text-2xl font-bold text-[#142B50] dark:text-white">AI Trip Planner</h1>
        <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
          <Stepper
            initialStep={1}
            onFinalStepCompleted={generate}
            stepCircleContainerClassName="mb-6"
          >
            <Step>
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-[#142B50] dark:text-white">Trip Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Destination" value={form.destination} onChange={(v) => setForm({ ...form, destination: v })} />
                  <Input label="Starting Location" value={form.origin} onChange={(v) => setForm({ ...form, origin: v })} />
                  <Input label="Departure Date" type="date" value={form.depart} onChange={(v) => setForm({ ...form, depart: v })} />
                  <Input label="Return Date" type="date" value={form.returnDate} onChange={(v) => setForm({ ...form, returnDate: v })} />
                </div>
              </div>
            </Step>
            <Step>
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-[#142B50] dark:text-white">Preferences</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Travelers" type="number" value={form.travelers} onChange={(v) => setForm({ ...form, travelers: v })} />
                  <Input label="Total Budget ($)" type="number" value={form.budget} onChange={(v) => setForm({ ...form, budget: v })} />
                  <Select label="Travel Type" value={form.type} onChange={(v) => setForm({ ...form, type: v })} options={travelTypes} />
                  <Select label="Transportation" value={form.transport} onChange={(v) => setForm({ ...form, transport: v })} options={["Flight", "Train", "Bus", "Car"]} />
                </div>
              </div>
            </Step>
            <Step>
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-[#142B50] dark:text-white">Review & Generate</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <SpotlightCard theme={theme === "dark" ? "dark" : "light"} className="p-4">
                    <p className="text-sm text-gray-400">Destination</p>
                    <p className="font-semibold text-white">{form.destination || "—"}</p>
                  </SpotlightCard>
                  <SpotlightCard theme={theme === "dark" ? "dark" : "light"} className="p-4">
                    <p className="text-sm text-gray-400">Travelers</p>
                    <p className="font-semibold text-white">{form.travelers}</p>
                  </SpotlightCard>
                  <SpotlightCard theme={theme === "dark" ? "dark" : "light"} className="p-4">
                    <p className="text-sm text-gray-400">Budget</p>
                    <p className="font-semibold text-white">${form.budget || "flexible"}</p>
                  </SpotlightCard>
                  <SpotlightCard theme={theme === "dark" ? "dark" : "light"} className="p-4">
                    <p className="text-sm text-gray-400">Type</p>
                    <p className="font-semibold text-white">{form.type}</p>
                  </SpotlightCard>
                </div>
                {loading && <p className="text-sm text-gray-500">Generating itinerary...</p>}
              </div>
            </Step>
          </Stepper>
        </Card>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {itinerary && (
          <FadeContent blur duration={600}>
            <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
              <div className="flex gap-2 mb-3 flex-wrap">
                <Button size="sm" onClick={saveTrip}>Save Trip</Button>
                <Button size="sm" variant="secondary" onClick={generate} disabled={loading}>{loading ? "Regenerating..." : "Regenerate"}</Button>
                <Button size="sm" variant="ghost" onClick={() => window.print()}>Download PDF</Button>
              </div>
              <div className="prose prose-sm max-w-none text-[#142B50] dark:text-white">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{itinerary}</ReactMarkdown>
              </div>
            </Card>
          </FadeContent>
        )}
      </div>
    </div>
  );
}
