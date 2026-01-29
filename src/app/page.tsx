"use client";

import { useEffect, useMemo, useState } from "react";
import type { User } from "@/data/usersRepo";
import UsersTable from "@/components/UsersTable";
import UserForm from "@/components/UserForm";

export default function HomePage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function refresh() {
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch("/api/users", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Failed to load users");
      setUsers(data.users ?? []);
    } catch (e: any) {
      setErr(String(e?.message ?? e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  const total = useMemo(() => users.length, [users]);

  return (
    <main className="min-h-screen p-6 flex justify-center bg-[#0b0e29]">
      <div className="w-full max-w-4xl p-12 bg-white rounded-xl h-auto flex-col justify-between flex">
        <div className="space-y-6">
          <header className="flex items-center justify-between">
            <div className="space-y-1">
              <h1 className="text-2xl font-semibold">LKMX - Users</h1>
              <p className="text-sm opacity-80">
                Total users: <b>{total}</b>
              </p>
            </div>
            <img src="dragon-home.svg" alt="Logo" className="w-24" />
          </header>

          <section className="rounded-xl border-2 p-4 space-y-3 border-[#00d0f6]">
            <h2 className="text-lg font-medium">Create user</h2>
            <UserForm
              onCreated={(user) => {
                setUsers((prev) => [user, ...prev]);
              }}
            />
          </section>

          <section className="rounded-xl border-2 p-4 space-y-3 border-[#00d0f6]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-medium">Users list</h2>
              <button
                className="rounded-lg border-2 px-3 py-1 text-sm border-[#0b0e29] cursor-pointer hover:bg-[#0b0e29] hover:text-white"
                onClick={refresh}
                disabled={loading}
              >
                {loading ? "Loading..." : "Refresh"}
              </button>
            </div>

            {err ? (
              <div className="text-sm text-red-600">{err}</div>
            ) : null}

            <UsersTable
              users={users}
              onUpdated={(user) => {
                setUsers((prev) => prev.map((item) => (item.id === user.id ? user : item)));
              }}
              onDeleted={(id) => {
                setUsers((prev) => prev.filter((item) => item.id !== id));
              }}
            />
          </section>

        </div>
        <div>
          <footer className="text-xs text-center opacity-60">
            &copy; 2026 - Powered by OmaroScript 
          </footer>
        </div>
      </div>
    </main>
  );
}
