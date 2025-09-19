"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import Card from "../components/Card";
import Loading from "../components/Loading";
import { INVALID_POSTS_GET_API, POSTS_GET_API } from "../lib/api";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function PostsPage() {
  const [useInvalidEndpoint, setUseInvalidEndpoint] = useState(false);

  const {
    data: posts,
    loading,
    error,
  } = useFetch<Post[]>(
    useInvalidEndpoint ? INVALID_POSTS_GET_API : POSTS_GET_API
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Posts</h1>

        <button
          onClick={() => setUseInvalidEndpoint((prev) => !prev)}
          className={`px-4 py-2 ${
            useInvalidEndpoint ? "bg-[#229142]" : "bg-red-500"
          }  text-white rounded-md text-sm font-medium cursor-pointer transition`}
        >
          {useInvalidEndpoint ? "Fetch Valid Posts" : "Simulate Error"}
        </button>
      </div>

      {/* Status messages */}
      {loading && <Loading />}
      {error && !loading && (
        <p className="text-red-500">❌ Failed to load posts: {error}</p>
      )}

      {/* Posts */}
      {!loading && !error && posts && (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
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
          {posts.slice(0, 12).map((post) => (
            <motion.div
              key={post.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="h-full"
            >
              <Link href={`/posts/${post.id}`}>
                <Card title={post.title}>
                  <p className="text-sm line-clamp-3">{post.body}</p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
