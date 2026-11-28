"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Send, Plus, Trash2, Loader2, Save } from "lucide-react";
import { useStore } from "@/lib/store";
import { authClient } from "@/lib/auth-client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Aurora from "@/components/reactbits/Backgrounds/Aurora/Aurora";

const LazyAurora = dynamic(() => import("@/components/reactbits/Backgrounds/Aurora/Aurora"), { ssr: false });

interface Msg { id: string; role: "user" | "assistant"; content: string; }

const SUGGESTED = [
  "Plan a 5-day trip to Goa.",
  "Best destinations under ₹10,000?",
  "Best places to visit in Manali.",
  "Suggest a family vacation.",
  "What is the best time to visit Kashmir?",
];

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [threadId, setThreadId] = useState<string | null>(null);
  useEffect(() => {
    setThreadId(localStorage.getItem("travel_thread_id"));
  }, []);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const { addTrip } = useStore();
  const [lastAnswer, setLastAnswer] = useState("");

  const sendMessage = async (text?: string) => {
    const message = (text ?? input).trim();
    if (!message) return;
    setError("");
    const userMsg: Msg = { id: Date.now().toString(), role: "user", content: message };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      // Get JWT token from Better Auth for API authorization
      let authToken = "";
      try {
        const { data } = await authClient.token();
        authToken = data?.token || "";
      } catch {}
      const response = await fetch("/api/travel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({ message, thread_id: threadId }),
      });
      const txt = await response.text();
      let data: any = null;
      try { data = txt ? JSON.parse(txt) : null; } catch { data = null; }
      if (!response.ok || !data || !data.success) {
        throw new Error((data && data.error) || txt || "Something went wrong.");
      }
      setThreadId(data.thread_id);
      if (typeof window !== "undefined") localStorage.setItem("travel_thread_id", data.thread_id);
      setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), role: "assistant", content: data.answer }]);
      setLastAnswer(data.answer);
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }
  };

  const newChat = () => {
    setMessages([]);
    setThreadId(null);
    localStorage.removeItem("travel_thread_id");
  };

  const clearChat = () => setMessages([]);

  return (
    <div className="relative min-h-[calc(100vh-120px)]">
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
        <LazyAurora colorStops={["#2563EB", "#FFB938", "#142B50"]} amplitude={0.8} blend={0.5} speed={0.3} />
      </div>
      <div className="relative z-0 flex gap-4 h-[calc(100vh-120px)]">
        {/* History sidebar */}
        <div className="hidden md:flex flex-col w-64 backdrop-blur-xl bg-white/70 dark:bg-[#1e293b]/60 rounded-2xl shadow-sm border border-white/20 dark:border-white/10 p-4">
          <Button onClick={newChat} className="mb-3"><Plus size={16} /> New Chat</Button>
          <div className="flex-1 overflow-y-auto text-sm text-gray-500">
            <p className="px-2 py-1">Chat history</p>
            <div className="mt-2 space-y-1">
              {messages.length === 0 ? (
                <p className="px-2 text-xs text-gray-400">No conversations yet.</p>
              ) : (
                <div className="px-2 py-1 rounded-lg bg-[#F5F7FC] dark:bg-[#0f172a] text-[#142B50] dark:text-white text-xs truncate">
                  {messages[0]?.content.slice(0, 40)}...
                </div>
              )}
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={clearChat}><Trash2 size={14} /> Clear</Button>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col backdrop-blur-xl bg-white/70 dark:bg-[#1e293b]/60 rounded-2xl shadow-sm border border-white/20 dark:border-white/10 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center py-10">
                <h2 className="text-xl font-bold text-[#142B50] dark:text-white">TripMate AI Chatbot</h2>
                <p className="text-gray-500 text-sm mt-1">Ask me anything about travel planning.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {SUGGESTED.map((s) => (
                    <motion.button
                      key={s}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => sendMessage(s)}
                      className="px-3 py-1.5 rounded-full bg-[#F5F7FC] dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white hover:bg-[#e8ecf5] dark:hover:bg-[#1e293b] transition-colors"
                    >
                      {s}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
            <AnimatePresence>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm shadow-sm ${m.role === "user" ? "bg-[#2563EB] text-white" : "bg-[#F5F7FC] dark:bg-[#0f172a] text-[#142B50] dark:text-white"}`}>
                    {m.role === "assistant" ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown> : m.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#F5F7FC] dark:bg-[#0f172a] px-4 py-3 rounded-2xl text-sm text-gray-500 flex items-center gap-2">
                  <Loader2 className="animate-spin" size={16} /> Thinking...
                </div>
              </div>
            )}
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <div ref={bottomRef} />
          </div>
          {lastAnswer && (
            <div className="px-3 pt-2">
              <Button size="sm" variant="secondary" onClick={() => { addTrip({ id: `t_${Date.now()}`, name: "Chat Plan", destination: "Trip", country: "", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800", startDate: new Date().toISOString().slice(0,10), endDate: new Date().toISOString().slice(0,10), travelers: 1, budget: 0, status: "upcoming", itinerary: lastAnswer }); alert("Saved to My Trips!"); }}>
                <Save size={14} /> Save to My Trips
              </Button>
            </div>
          )}
          <div className="border-t border-gray-100 dark:border-white/10 p-3 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              placeholder="Type your travel request..."
              className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] shadow-[0_0_15px_rgba(37,99,235,0.15)]"
            />
            <Button onClick={() => sendMessage()} disabled={loading}><Send size={16} /></Button>
          </div>
        </div>
      </div>
    </div>
  );
}
