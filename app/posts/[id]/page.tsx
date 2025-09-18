"use client";

import Loading from "@/app/components/Loading";
import { useFetch } from "@/app/hooks/useFetch";
import { SINGLE_POST_GET_API } from "@/app/lib/api";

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
  } = useFetch<Post>(SINGLE_POST_GET_API(params.id));

  if (loading) return <Loading />;
  if (error)
    return <p className="text-red-500">Failed to load post: {error}</p>;

  if (!post) return <p className="">Post not found</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl capitalize font-bold">{post.title}</h1>
      <p className="">{post.body}</p>
    </div>
  );
}
