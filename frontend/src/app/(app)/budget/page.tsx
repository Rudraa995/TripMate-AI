"use client";
import React, { useState } from "react";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useStore } from "@/lib/store";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { Plus, Trash2 } from "lucide-react";

const CATEGORIES = ["Accommodation", "Food", "Transportation", "Shopping", "Activities", "Other"] as const;

export default function BudgetPage() {
  const { expenses, addExpense, updateExpense, deleteExpense } = useStore();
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#142B50]">Budget Tracker</h1>
        <Button onClick={() => { setShowForm(true); setEditing(null); }}><Plus size={16} /> Add Expense</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card><p className="text-sm text-gray-500">Total Budget</p><p className="text-2xl font-bold text-[#142B50]">${totalBudget}</p></Card>
        <Card><p className="text-sm text-gray-500">Total Spent</p><p className="text-2xl font-bold text-[#2563EB]">${totalSpent}</p></Card>
        <Card><p className="text-sm text-gray-500">Remaining</p><p className="text-2xl font-bold text-green-600">${remaining}</p></Card>
        <Card><p className="text-sm text-gray-500">Avg Daily</p><p className="text-2xl font-bold text-[#142B50]">${avgDaily}</p></Card>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3">
        <div className="bg-[#2563EB] h-3 rounded-full" style={{ width: `${Math.min(100, (totalSpent / totalBudget) * 100)}%` }} />
      </div>

      {showForm && (
        <Card>
          <h2 className="font-bold text-[#142B50] mb-3">{editing ? "Edit Expense" : "Add Expense"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
            <input placeholder="Amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 text-sm">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
            <input placeholder="Payment method" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
            <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
          </div>
          <div className="flex gap-2 mt-3">
            <Button onClick={submit}>{editing ? "Update" : "Add"}</Button>
            <Button variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h2 className="font-bold text-[#142B50] mb-3">Category Breakdown</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {pieData.map((_, i) => <Cell key={i} fill={["#2563EB", "#FFB938", "#142B50", "#94a3b8", "#22c55e", "#ef4444"][i % 6]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h2 className="font-bold text-[#142B50] mb-3">Spending Trend</h2>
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

      <Card>
        <div className="flex gap-3 mb-3">
          <input placeholder="Search expenses..." value={search} onChange={(e) => setSearch(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 text-sm flex-1" />
          <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 text-sm">
            <option>All</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="py-2">Name</th><th>Amount</th><th>Category</th><th>Date</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id} className="border-b border-gray-50">
                  <td className="py-2 text-[#142B50]">{e.name}</td>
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

      <Card className="bg-blue-50">
        <p className="text-sm text-[#142B50]">💡 AI Budget Advisor: You have spent {((totalSpent / totalBudget) * 100).toFixed(0)}% of your budget. Consider reducing shopping expenses to stay within your planned budget.</p>
      </Card>
    </div>
  );
}

