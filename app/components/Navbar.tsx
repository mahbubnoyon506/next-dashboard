"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <header className="w-full h-14 bg-[#3C3C3C] shadow flex items-center justify-between px-3 md:px-6">
      <h1 className="text-lg font-semibold text-white">Frontend Dashboard</h1>

      <div className="flex items-center gap-4">
        {session ? (
          <>
            <Link
              href="/profile"
              className="text-sm text-white hover:underline"
            >
              {session.user?.name}
            </Link>
            <button
              onClick={() => signOut()}
              className="px-5 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              Sign Out
            </button>
          </>
        ) : (
          <button
            onClick={() => signIn("google")}
            className="px-5 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}
