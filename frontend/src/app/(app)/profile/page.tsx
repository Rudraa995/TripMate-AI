"use client";
import React, { useState } from "react";
import Card from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { useStore } from "@/lib/store";
import { User } from "@/types";


export default function ProfilePage() {
  const { user, updateUser } = useStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<User>(user);

  const save = () => { updateUser(form); setEditing(false); };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#142B50]">My Profile</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="text-center">
          <img
            src={user.gender === "female" ? "/avatars/female.svg" : user.gender === "male" ? "/avatars/male.svg" : user.avatar}
            alt={user.name}
            className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-white shadow"
          />
          <h2 className="mt-3 font-bold text-[#142B50]">{user.name}</h2>
          <p className="text-sm text-gray-500">{user.email}</p>
          <p className="text-sm text-gray-500">{user.country}</p>
          <Button className="mt-4" onClick={() => setEditing(true)}>Edit Profile</Button>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="font-bold text-[#142B50] mb-3">Travel Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Stat label="Total Trips" value={user.totalTrips} />
            <Stat label="Places Visited" value={user.placesVisited} />
            <Stat label="Countries" value={user.countriesExplored} />
            <Stat label="Completed" value={user.completedTrips} />
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="font-bold text-[#142B50] mb-3">Travel Preferences</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div><span className="font-medium text-[#142B50]">Favorite Destinations:</span> {user.preferences.favoriteDestinations.join(", ")}</div>
          <div><span className="font-medium text-[#142B50]">Travel Type:</span> {user.preferences.travelType}</div>
          <div><span className="font-medium text-[#142B50]">Budget:</span> {user.preferences.budgetPreference}</div>
          <div><span className="font-medium text-[#142B50]">Transport:</span> {user.preferences.transportation}</div>
          <div><span className="font-medium text-[#142B50]">Accommodation:</span> {user.preferences.accommodation}</div>
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-[#142B50] mb-3">Profile Settings</h2>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="p-3 bg-[#F5F7FC] rounded-lg">Personal Information</div>
          <div className="p-3 bg-[#F5F7FC] rounded-lg">Travel Preferences</div>
          <div className="p-3 bg-[#F5F7FC] rounded-lg">Notifications</div>
          <div className="p-3 bg-[#F5F7FC] rounded-lg">Privacy Settings</div>
          <div className="p-3 bg-[#F5F7FC] rounded-lg">Account Settings</div>
        </div>
        <Button variant="danger" className="mt-4">Logout</Button>
      </Card>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl p-5 w-full max-w-md space-y-3">
            <h3 className="font-bold text-[#142B50]">Edit Profile</h3>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm" placeholder="Name" />
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm" placeholder="Email" />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm" placeholder="Phone" />
            <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm" placeholder="Country" />
            <div className="flex gap-3">
              <button type="button" onClick={() => setForm({ ...form, gender: "male" })} className={`flex-1 py-2 rounded-lg border text-sm font-medium ${form.gender === "male" ? "bg-[#2563EB] text-white border-[#2563EB]" : "bg-white text-[#142B50] border-gray-200"}`}>Male</button>
              <button type="button" onClick={() => setForm({ ...form, gender: "female" })} className={`flex-1 py-2 rounded-lg border text-sm font-medium ${form.gender === "female" ? "bg-[#FFB938] text-[#142B50] border-[#FFB938]" : "bg-white text-[#142B50] border-gray-200"}`}>Female</button>
            </div>
            <div className="flex gap-2">
              <Button onClick={save}>Save</Button>
              <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-[#F5F7FC] rounded-lg p-3 text-center">
      <p className="text-2xl font-bold text-[#142B50]">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}

