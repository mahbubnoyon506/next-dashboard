"use client";

import { motion } from "framer-motion";

const stats = [
  { title: "Posts", value: 120 },
  { title: "Users", value: 50 },
  { title: "Visits", value: "12k" },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section>
        <h1 className="text-2xl font-bold mb-2">Welcome to the Dashboard 👋</h1>
        <p className="text-gray-600">Here’s a quick overview of your data.</p>
      </section>

      {/* Stats Section with Animation */}
      <motion.section
        className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
          },
        }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-xl shadow p-6 flex flex-col items-center"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
          >
            <span className="text-3xl font-bold">{stat.value}</span>
            <span className="text-gray-500">{stat.title}</span>
          </motion.div>
        ))}
      </motion.section>
    </div>
  );
}
