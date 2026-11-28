"use client";
import React, { useState } from "react";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { UserPlus, Mail, Lock, User, Mars, Venus, Sun, Moon } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/lib/theme";

export default function SignupPage() {
  const { theme, toggle, mounted: themeMounted } = useTheme();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!username.trim() || !email.trim() || !password) {
      setError("All fields are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const { error } = await authClient.signUp.email({
        name: username,
        email: email.trim(),
        password,
        username,
        gender,
      } as any);
      if (error) {
        setError(error.message || "Signup failed.");
      } else {
        setSuccess("Signup successful. Please signin.");
        setTimeout(() => { window.location.href = "/login"; }, 800);
      }
    } catch (e: any) {
      setError(e?.message || "Signup failed.");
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
          <h1 className="text-2xl font-bold text-[#142B50]">Create your account</h1>
          <p className="text-sm text-gray-500 mt-1">Sign up to start planning trips</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#142B50] mb-1">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="john_doe" className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#142B50] mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#142B50] mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#142B50] mb-1">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#142B50] mb-2">Gender</label>
            <div className="grid grid-cols-2 gap-3">
              <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${gender === "male" ? "bg-[#2563EB]/10 border-[#2563EB] text-[#2563EB]" : "bg-white border-gray-200 text-[#142B50] hover:bg-[#F5F7FC]"}`}>
                <input type="radio" name="gender" value="male" checked={gender === "male"} onChange={() => setGender("male")} className="sr-only" />
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${gender === "male" ? "bg-[#2563EB] text-white" : "bg-[#F5F7FC] text-[#142B50]"}`}>
                  <Mars size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">Male</p>
                  <p className="text-xs text-gray-400">He / Him</p>
                </div>
                {gender === "male" && <span className="w-2 h-2 rounded-full bg-[#2563EB]" />}
              </label>
              <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${gender === "female" ? "bg-[#FFB938]/15 border-[#FFB938] text-[#142B50]" : "bg-white border-gray-200 text-[#142B50] hover:bg-[#F5F7FC]"}`}>
                <input type="radio" name="gender" value="female" checked={gender === "female"} onChange={() => setGender("female")} className="sr-only" />
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${gender === "female" ? "bg-[#FFB938] text-[#142B50]" : "bg-[#F5F7FC] text-[#142B50]"}`}>
                  <Venus size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">Female</p>
                  <p className="text-xs text-gray-400">She / Her</p>
                </div>
                {gender === "female" && <span className="w-2 h-2 rounded-full bg-[#FFB938]" />}
              </label>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-600 text-sm">{success}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </Button>
        </form>
        <p className="text-sm text-gray-500 mt-4 text-center">
          Already have an account?{" "}
          <a href="/login" className="text-[#2563EB] font-medium hover:underline">Sign in</a>
        </p>
      </Card>
    </div>
  );
}
