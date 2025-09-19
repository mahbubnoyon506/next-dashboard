"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/"); // redirect if not logged in
    }
  }, [status, router]);

  if (status === "loading") {
    return <p className="text-gray-300">Loading profile...</p>;
  }

  if (!session) return null;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Profile</h1>
      {session.user?.image && (
        <img
          src={session.user.image}
          alt="Profile"
          className="w-20 h-20 rounded-full border"
        />
      )}
      <p>
        <strong>Name:</strong> {session.user?.name}
      </p>
      <p>
        <strong>Email:</strong> {session.user?.email}
      </p>
    </div>
  );
}
