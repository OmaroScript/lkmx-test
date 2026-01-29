"use client";

import { useState } from "react";
import type { User } from "@/data/usersRepo";

function autoClear(setMsg: (v: string | null) => void) {
  setTimeout(() => setMsg(null), 3000);
}


export default function UserForm({ onCreated }: { onCreated: (u: User) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSaving(true);

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Failed to create user");

      onCreated(data.user);
      setName("");
      setEmail("");
      setMsg("User created ✅");
      autoClear(setMsg);
    } catch (err: any) {
      setMsg(String(err?.message ?? err));
      autoClear(setMsg);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-3 md:grid-cols-2">
        <label className="space-y-1">
          <div className="text-sm font-medium">Name</div>
          <input
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#0b0e29] focus:ring-1 focus:ring-[#0b0e29] transition-all"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            required
            disabled={saving}
          />
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Email</div>
          <input
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-[#0b0e29] focus:ring-1 focus:ring-[#0b0e29] transition-all"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@company.com"
            required
            disabled={saving}
            type="email"
          />
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="rounded-lg border-2 px-4 py-2 text-sm border-[#0b0e29] cursor-pointer hover:bg-[#0b0e29] hover:text-white"
          disabled={saving}
        >
          {saving ? "Saving..." : "Create"}
        </button>

        {msg ? <div className="text-sm opacity-80">{msg}</div> : null}
      </div>
    </form>
  );
}
