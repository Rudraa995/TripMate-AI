"use client";
import React, { useState } from "react";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Mail, Phone, Clock, HelpCircle, MapPin } from "lucide-react";
import Link from "next/link";

const FAQS = [
  { q: "How do I plan a trip?", a: "Use the AI Trip Planner from the top navigation. Enter your destination, dates, travelers, and budget to generate a personalized itinerary." },
  { q: "How does the AI Chatbot work?", a: "Ask anything about travel planning in the AI Chatbot. It uses your travel preferences and live data to suggest flights, hotels, and itineraries." },
  { q: "Can I save my trips?", a: "Yes. Any trip generated in the AI Trip Planner or saved from the chatbot appears in My Trips, where you can view, edit, or duplicate it." },
  { q: "How do I track my budget?", a: "Go to Budget Tracker to add expenses, view category-wise spending, and see your remaining balance." },
  { q: "How do I explore destinations?", a: "Use Explore Destinations to browse popular places with ratings, budgets, and best times to visit. Click a destination for full details." },
  { q: "Is my data saved?", a: "Trips, expenses, and preferences are stored locally in your browser so they persist across refreshes." },
];

const CONTACTS = [
  { label: "Email", icon: <Mail size={18} />, value: "support@tripmate.ai" },
  { label: "Phone", icon: <Phone size={18} />, value: "+91 98765 43210" },
  { label: "Response Time", icon: <Clock size={18} />, value: "Within 24 hours" },
  { label: "Office", icon: <MapPin size={18} />, value: "Ahmedabad, Gujarat, India" },
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <Link href="/dashboard" className="text-sm text-[#2563EB]">← Back to Dashboard</Link>
      <h1 className="text-2xl font-bold text-[#142B50]">Help & Support</h1>
      <p className="text-gray-600">Need help? We are here to assist you with your travel planning.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h2 className="font-bold text-[#142B50] mb-4">Frequently Asked Questions</h2>
          <div className="space-y-2">
            {FAQS.map((f, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-[#F5F7FC] text-[#142B50] font-semibold text-sm hover:bg-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle size={16} /> {f.q}
                  </span>
                  <span className={openFaq === i ? "text-[#2563EB] rotate-180" : "text-gray-400"}>&gt;</span>
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-3 text-sm text-gray-600 border-t border-gray-100">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-bold text-[#142B50] mb-4">Contact Us</h2>
          <div className="space-y-4">
            {CONTACTS.map((c) => (
              <div key={c.label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F5F7FC] flex items-center justify-center text-[#2563EB]">
                  {c.icon}
                </div>
                <div>
                  <p className="text-sm text-gray-500">{c.label}</p>
                  <p className="text-sm font-medium text-[#142B50]">{c.value}</p>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="secondary">Send us a message</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
