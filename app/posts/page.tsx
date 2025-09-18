"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useFetch } from "../hooks/useFetch";
import Card from "../components/Card";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function PostsPage() {
  const {
    data: posts,
    loading,
    error,
  } = useFetch<Post[]>("https://jsonplaceholder.typicode.com/posts");

  if (loading) return <p className="text-gray-600">Loading posts...</p>;
  if (error)
    return <p className="text-red-500">Failed to load posts: {error}</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Posts</h1>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {posts?.slice(0, 12).map((post) => (
          <motion.div
            key={post.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Link href={`/posts/${post.id}`}>
              <Card title={post.title}>
                <p className="text-gray-600 text-sm line-clamp-3">
                  {post.body}
                </p>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
