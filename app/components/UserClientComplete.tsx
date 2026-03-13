"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function UsersClientComplete() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const router = useRouter();

  async function loadUsers() {
    try {
      const res = await fetch("/api/users");

      if (!res.ok) {
        console.error("API Error:", res.status);
        return;
      }

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    try {
      if (editingId === null) {
        await fetch("/api/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email }),
        });
      } else {
        await fetch("/api/users", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingId,
            name,
            email,
          }),
        });
      }

      setName("");
      setEmail("");
      setEditingId(null);

      loadUsers();
    } catch (err) {
      console.error(err);
    }
  }

  async function remove(id: number) {
    try {
      await fetch("/api/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      loadUsers();
    } catch (err) {
      console.error(err);
    }
  }

  function edit(user: User) {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-2xl font-bold mb-6 text-center">
            {editingId ? "✏️ Edit User" : "➕ Add User"}
          </h2>

          <form onSubmit={submit} className="space-y-4">

            <input
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              type="submit"
              className="w-full py-2 bg-blue-600 text-white rounded-lg"
            >
              {editingId ? "Update User" : "Add User"}
            </button>

          </form>

          <hr className="my-8" />

          <h2 className="text-xl font-semibold mb-4">User List</h2>

          <ul className="space-y-3">
            {users.map((u) => (
              <li
                key={u.id}
                className="flex justify-between items-center bg-gray-50 border rounded-xl p-4"
              >
                <div>
                  <p className="font-semibold">{u.name}</p>
                  <p className="text-sm text-gray-500">{u.email}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 bg-green-500 text-white rounded"
                    onClick={() => router.push(`/posts?userId=${u.id}`)}
                  >
                    Post
                  </button>

                  <button
                    onClick={() => edit(u)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => remove(u.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>

              </li>
            ))}
          </ul>

        </div>
      </div>
    </div>
  );
}