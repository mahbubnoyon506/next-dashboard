"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Home, FileText, Users } from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.aside
      animate={{ width: isOpen ? 200 : 60 }}
      className="min-h-screen bg-gray-900 text-white flex flex-col"
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="hidden md:block p-4 focus:outline-none cursor-pointer"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Navigation */}
      <nav className="flex flex-col gap-4 mt-6">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-2 hover:bg-gray-800"
        >
          <Home size={20} />
          {isOpen && <span>Dashboard</span>}
        </Link>
        <Link
          href="/posts"
          className="flex items-center gap-3 px-4 py-2 hover:bg-gray-800"
        >
          <FileText size={20} />
          {isOpen && <span>Posts</span>}
        </Link>
        <Link
          href="/users"
          className="flex items-center gap-3 px-4 py-2 hover:bg-gray-800"
        >
          <Users size={20} />
          {isOpen && <span>Users</span>}
        </Link>
      </nav>
    </motion.aside>
  );
}
