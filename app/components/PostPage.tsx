"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  content: string;
  userId: number;
  user: {
    name: string;
    email: string;
  };
};

export default function PostPage() {
  const searchParams = useSearchParams();
  const userId = searchParams.get("userId");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [userName, setUserName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  async function loadPosts() {
  const res = await fetch(`/api/posts?userId=${userId}`);
  const data = await res.json();
  setPosts(data.posts);
  setUserName(data.user?.name || "User");

  if (data.length > 0) {
    setUserName(data[0].user.name);
  }
}

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    if (editingId === null) {
      await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          userId: Number(userId),
        }),
      });
    } else {
      await fetch("/api/posts", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editingId,
          title,
          content,
        }),
      });
    }

    setTitle("");
    setContent("");
    setEditingId(null);
    loadPosts();
  }

  async function remove(id: number) {
    await fetch("/api/posts", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    loadPosts();
  }

  function edit(post: Post) {
    setEditingId(post.id);
    setTitle(post.title);
    setContent(post.content);
  }

  useEffect(() => {
    if (userId) loadPosts();
  }, [userId]);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h1 className="text-2xl font-bold mb-6 text-center">
            Post ของ {userName}
          </h1>

          {/* FORM */}

          <form onSubmit={submit} className="space-y-4">

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Title
              </label>

              <input
                className="w-full border rounded-lg px-4 py-2"
                placeholder="Post title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Content
              </label>

              <textarea
                className="w-full border rounded-lg px-4 py-2"
                placeholder="Post content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            <div className="flex gap-3">

              <button
                type="submit"
                className={`flex-1 py-2 rounded-lg text-white
                  ${
                    editingId
                      ? "bg-yellow-500 hover:bg-yellow-600"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
              >
                {editingId ? "Update Post" : "Add Post"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setTitle("");
                    setContent("");
                  }}
                  className="flex-1 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

          <hr className="my-8" />

          {/* POST LIST */}

          <h2 className="text-xl font-semibold mb-4">Post List</h2>

          <ul className="space-y-3">

            {posts.map((p) => (

              <li
                key={p.id}
                className="flex justify-between items-center bg-gray-50 border rounded-xl p-4 hover:shadow-md transition"
              >

                <div>
                  <p className="font-semibold text-gray-800">
                    {p.title}
                  </p>

                  <p className="text-sm text-gray-500">
                    {p.content}
                  </p>
                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() => edit(p)}
                    className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => remove(p.id)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm"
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