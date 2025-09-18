"use client";

import { useFetch } from "@/app/hooks/useFetch";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function PostDetails({ params }: { params: { id: string } }) {
  const {
    data: post,
    loading,
    error,
  } = useFetch<Post>(`https://jsonplaceholder.typicode.com/posts/${params.id}`);

  if (loading) return <p className="text-gray-600">Loading post...</p>;
  if (error)
    return <p className="text-red-500">Failed to load post: {error}</p>;

  if (!post) return <p className="text-gray-600">Post not found</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <p className="text-gray-700">{post.body}</p>
    </div>
  );
}
