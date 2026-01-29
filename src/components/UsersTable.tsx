"use client";

import { useState } from "react";
import type { User } from "@/data/usersRepo";
import ConfirmModal from "@/components/ConfirmModal";

export default function UsersTable({
  users,
  onUpdated,
  onDeleted
}: {
  users: User[];
  onUpdated: (u: User) => void;
  onDeleted: (id: number) => void;
}) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);


  function startEdit(u: User) {
    setErr(null);
    setEditingId(u.id);
    setName(u.name);
    setEmail(u.email);
  }

  function cancelEdit() {
    setEditingId(null);
    setName("");
    setEmail("");
    setErr(null);
  }

  async function saveEdit(id: number) {
    setErr(null);
    setBusyId(id);
    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Failed to update user");

      onUpdated(data.user);
      cancelEdit();
    } catch (e: any) {
      setErr(String(e?.message ?? e));
    } finally {
      setBusyId(null);
    }
  }

  function askDelete(u: User) {
  setErr(null);
  setDeleteTarget(u);
  setConfirmOpen(true);
}

async function confirmDelete() {
  if (!deleteTarget) return;

  const id = deleteTarget.id;
  setBusyId(id);
  setErr(null);

  try {
    const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error ?? "Failed to delete user");

    onDeleted(id);
    if (editingId === id) cancelEdit();
    setConfirmOpen(false);
    setDeleteTarget(null);
  } catch (e: any) {
    setErr(String(e?.message ?? e));
  } finally {
    setBusyId(null);
  }
}


  return (
    <div className="overflow-auto space-y-2">
      {err ? <div className="text-sm text-[#ff0548]">{err}</div> : null}

      <table className="w-full text-sm">
        <thead className="text-left">
          <tr className="border-b">
            <th className="py-2 pr-3">ID</th>
            <th className="py-2 pr-3">Name</th>
            <th className="py-2 pr-3">Email</th>
            <th className="py-2 pr-3">Created</th>
            <th className="py-2 pr-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td className="py-3 opacity-70" colSpan={5}>
                No users yet.
              </td>
            </tr>
          ) : (
            users.map((user) => {
              const isEditing = editingId === user.id;
              const isBusy = busyId === user.id;

              return (
                <tr key={user.id} className="border-b align-top">
                  <td className="py-2 pr-3">{user.id}</td>

                  <td className="py-2 pr-3">
                    {isEditing ? (
                      <input
                        className="w-full rounded-lg border px-2 py-1"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isBusy}
                      />
                    ) : (
                      user.name
                    )}
                  </td>

                  <td className="py-2 pr-3">
                    {isEditing ? (
                      <input
                        className="w-full rounded-lg border px-2 py-1"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isBusy}
                        type="email"
                      />
                    ) : (
                      user.email
                    )}
                  </td>

                  <td className="py-2 pr-3">
                    {new Date(user.created_at).toLocaleString()}
                  </td>

                  <td className="py-2 pr-3">
                    <div className="flex flex-wrap gap-2">
                      {!isEditing ? (
                        <>
                          <button
                            className="rounded-lg border-2 px-3 py-1 border-[#0b0e29] cursor-pointer hover:bg-[#0b0e29] hover:text-white"
                            onClick={() => startEdit(user)}
                            disabled={isBusy}
                          >
                            Edit
                          </button>
                          <button
                            className="rounded-lg border-2 px-3 py-1 hover:bg-[#ff0548] hover:text-white border-[#ff0548] cursor-pointer"
                            onClick={() => askDelete(user)}
                            disabled={isBusy}
                          >
                            Delete
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="rounded-lg border-2 px-3 py-1 cursor-pointer border-[#28a745] hover:bg-[#28a745] hover:text-white"
                            onClick={() => saveEdit(user.id)}
                            disabled={isBusy}
                          >
                            {isBusy ? "Saving..." : "Save"}
                          </button>
                          <button
                            className="rounded-lg border-2 px-3 py-1 border-[#0b0e29] cursor-pointer hover:bg-[#0b0e29] hover:text-white"
                            onClick={cancelEdit}
                            disabled={isBusy}
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      <ConfirmModal
          open={confirmOpen}
          title="Delete user"
          message={
            deleteTarget
              ? `Are you sure you want to delete "${deleteTarget.name}"? This action cannot be undone.`
              : "Are you sure?"
          }
          confirmText="Delete"
          cancelText="Cancel"
          danger
          loading={busyId !== null && deleteTarget?.id === busyId}
          onClose={() => {
            if (busyId) return;
            setConfirmOpen(false);
            setDeleteTarget(null);
          }}
          onConfirm={confirmDelete}
        />

    </div>
  );
}
