"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-pink-500 to-rose-500 shadow-md">
      <div className="px-6 mr-20">
        <div className="flex justify-between items-center h-12">


          <div className="text-white font-bold text-xl">
            Kanjanawadee
          </div>

          <div className="flex gap-6">
            <Link
              href="/"
              className="text-white hover:text-pink-200 transition font-medium"
            >
              Home
            </Link>

            <Link
              href="/users"
              className="text-white hover:text-pink-200 transition font-medium"
            >
              Users
            </Link>

            <Link
              href="/posts"
              className="text-white hover:text-pink-200 transition font-medium"
            >
              Posts
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}