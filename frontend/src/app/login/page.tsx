"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { Sun, Moon } from "lucide-react";
import { Lock, Mail } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const { updateUser } = useStore();
  const { theme, toggle, mounted: themeMounted } = useTheme();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    if (!username.trim() || !password) {
      setError("Username/email and password are required.");
      setLoading(false);
      return;
    }
    try {
      const isEmail = username.includes("@");
      const { data, error } = isEmail
        ? await authClient.signIn.email({ email: username.trim(), password })
        : await authClient.signIn.username({ username: username.trim(), password });
      if (error) {
        setError(error.message || "Invalid credentials.");
      } else {
        localStorage.setItem("tm_auth", "true");
        const u: any = data?.user;
        if (u) updateUser({ name: u.name || username, email: u.email || "", gender: u.gender });
        router.push("/dashboard");
      }
    } catch (e: any) {
      setError(e?.message || "Sign in failed.");
    }
    setLoading(false);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#F5F7FC] p-4">
      <button
        onClick={toggle}
        aria-label="Toggle theme"
        className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/20 text-[#142B50]"
      >
        {themeMounted && theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
      </button>
      <Card className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#FFB938] flex items-center justify-center text-[#142B50] font-bold text-xl mx-auto mb-3">T</div>
          <h1 className="text-2xl font-bold text-[#142B50]">Welcome to TripMate AI</h1>
          <p className="text-sm text-gray-500 mt-1">Sign in to continue</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#142B50] mb-1">Username / Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="rudraa@995" className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#142B50] mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
            </div>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</Button>
        </form>
        <p className="text-sm text-gray-500 mt-2 text-center">
          New here?{" "}
          <a href="/signup" className="text-[#2563EB] font-medium hover:underline">Create an account</a>
        </p>
      </Card>
    </div>
  );
}
