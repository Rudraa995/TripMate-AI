"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const LazyAurora = dynamic(() => import("@/components/reactbits/Backgrounds/Aurora/Aurora"), { ssr: false });
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { Plus, Trash2 } from "lucide-react";
import CountUp from "@/components/reactbits/TextAnimations/CountUp/CountUp";
import SpotlightCard from "@/components/reactbits/Components/SpotlightCard/SpotlightCard";

const CATEGORIES = ["Accommodation", "Food", "Transportation", "Shopping", "Activities", "Other"] as const;

export default function BudgetPage() {
  const { expenses, addExpense, updateExpense, deleteExpense } = useStore();
  const { theme } = useTheme();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", amount: "", category: "Food", date: "", paymentMethod: "Cash", description: "" });
  const [filterCat, setFilterCat] = useState("All");
  const [search, setSearch] = useState("");

  const totalBudget = 2000;
  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = totalBudget - totalSpent;
  const avgDaily = expenses.length ? (totalSpent / 30).toFixed(2) : "0";

  const pieData = CATEGORIES.map((c) => ({ name: c, value: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0) })).filter((x) => x.value > 0);

  const lineData = expenses.slice().reverse().map((e, i) => ({ name: `D${i + 1}`, spent: e.amount }));

  const filtered = expenses.filter((e) => {
    const matchCat = filterCat === "All" || e.category === filterCat;
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const submit = () => {
    if (!form.name || !form.amount) return;
    const data = { name: form.name, amount: parseFloat(form.amount), category: form.category as any, date: form.date || new Date().toISOString().slice(0, 10), paymentMethod: form.paymentMethod, description: form.description };
    if (editing) {
      updateExpense(editing, data);
      setEditing(null);
    } else {
      addExpense({ id: `e_${Date.now()}`, ...data });
    }
    setForm({ name: "", amount: "", category: "Food", date: "", paymentMethod: "Cash", description: "" });
    setShowForm(false);
  };

  const startEdit = (e: any) => {
    setEditing(e.id);
    setForm({ name: e.name, amount: String(e.amount), category: e.category, date: e.date, paymentMethod: e.paymentMethod, description: e.description || "" });
    setShowForm(true);
  };

  const spotlightTheme = theme === "dark" ? "dark" : "light";

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
        <LazyAurora colorStops={["#2563EB", "#FFB938", "#142B50"]} amplitude={0.8} blend={0.5} speed={0.3} />
      </div>
      <div className="relative z-0 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#142B50] dark:text-white">Budget Tracker</h1>
          <Button onClick={() => { setShowForm(true); setEditing(null); }}><Plus size={16} /> Add Expense</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <SpotlightCard theme={spotlightTheme} className="p-5">
            <p className="text-sm text-gray-500">Total Budget</p>
            <p className="text-2xl font-bold text-[#142B50] dark:text-white"><CountUp to={totalBudget} prefix="$" duration={1.2} /></p>
          </SpotlightCard>
          <SpotlightCard theme={spotlightTheme} className="p-5">
            <p className="text-sm text-gray-500">Total Spent</p>
            <p className="text-2xl font-bold text-[#2563EB]"><CountUp to={totalSpent} prefix="$" duration={1.2} /></p>
          </SpotlightCard>
          <SpotlightCard theme={spotlightTheme} className="p-5">
            <p className="text-sm text-gray-500">Remaining</p>
            <p className="text-2xl font-bold text-green-600"><CountUp to={remaining} prefix="$" duration={1.2} /></p>
          </SpotlightCard>
          <SpotlightCard theme={spotlightTheme} className="p-5">
            <p className="text-sm text-gray-500">Avg Daily</p>
            <p className="text-2xl font-bold text-[#142B50] dark:text-white"><CountUp to={parseFloat(avgDaily)} prefix="$" decimals={2} duration={1.2} /></p>
          </SpotlightCard>
        </div>

        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
          <motion.div
            className="bg-[#2563EB] h-3 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, (totalSpent / totalBudget) * 100)}%` }}
            transition={{ duration: 0.8 }}
          />
        </div>

        {showForm && (
          <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
            <h2 className="font-bold text-[#142B50] dark:text-white mb-3">{editing ? "Edit Expense" : "Add Expense"}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white" />
              <input placeholder="Amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white" />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white">
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white" />
              <input placeholder="Payment method" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white" />
              <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white" />
            </div>
            <div className="flex gap-2 mt-3">
              <Button onClick={submit}>{editing ? "Update" : "Add"}</Button>
              <Button variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
            <h2 className="font-bold text-[#142B50] dark:text-white mb-3">Category Breakdown</h2>
            <div className="h-56 flex items-center justify-center">
              <PieChart width={320} height={224}>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label isAnimationActive={false}>
                  {pieData.map((_, i) => <Cell key={i} fill={["#2563EB", "#FFB938", "#142B50", "#94a3b8", "#22c55e", "#ef4444"][i % 6]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </div>
          </Card>
          <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
            <h2 className="font-bold text-[#142B50] dark:text-white mb-3">Spending Trend</h2>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="spent" stroke="#2563EB" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <Card className="backdrop-blur-xl bg-white/80 dark:bg-[#1e293b]/60">
          <div className="flex gap-3 mb-3">
            <input placeholder="Search expenses..." value={search} onChange={(e) => setSearch(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white flex-1" />
            <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0f172a] text-sm text-[#142B50] dark:text-white">
              <option>All</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100 dark:border-white/10">
                  <th className="py-2">Name</th><th>Amount</th><th>Category</th><th>Date</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e) => (
                  <tr key={e.id} className="border-b border-gray-50 dark:border-white/5">
                    <td className="py-2 text-[#142B50] dark:text-white">{e.name}</td>
                    <td>${e.amount}</td>
                    <td>{e.category}</td>
                    <td>{e.date}</td>
                    <td className="flex gap-2">
                      <button onClick={() => startEdit(e)} className="text-[#2563EB]">Edit</button>
                      <button onClick={() => deleteExpense(e.id)} className="text-red-500"><Trash2 size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && <p className="text-center text-gray-500 py-6">No expenses found.</p>}
        </Card>

        <Card className="bg-blue-50 dark:bg-blue-900/20">
          <p className="text-sm text-[#142B50] dark:text-white">💡 AI Budget Advisor: You have spent {((totalSpent / totalBudget) * 100).toFixed(0)}% of your budget. Consider reducing shopping expenses to stay within your planned budget.</p>
        </Card>
      </div>
    </div>
  );
}
