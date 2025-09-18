"use client";

import { useState } from "react";
import { useFetch } from "../hooks/useFetch";

interface User {
  id: number;
  name: string;
  email: string;
  company: { name: string };
  phone: string;
  website: string;
}

export default function UsersPage() {
  const {
    data: users,
    loading,
    error,
  } = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  if (loading) return <p className="text-gray-600">Loading users...</p>;
  if (error)
    return <p className="text-red-500">Failed to load users: {error}</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Users</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-4 py-2">Name</th>
              <th className="text-left px-4 py-2">Email</th>
              <th className="text-left px-4 py-2">Company</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-gray-50 cursor-pointer"
                onClick={() => setSelectedUser(user)}
              >
                <td className="px-4 py-2">{user.name}</td>
                <td className="px-4 py-2">{user.email}</td>
                <td className="px-4 py-2">{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Placeholder for modal (we'll build next) */}
      {selectedUser && (
        <div className="mt-4 text-sm text-gray-600">
          <p>Selected User: {selectedUser.name}</p>
          <p>Email: {selectedUser.email}</p>
          <p>Phone: {selectedUser.phone}</p>
          <p>Website: {selectedUser.website}</p>
          <p>Company: {selectedUser.company.name}</p>
        </div>
      )}
    </div>
  );
}
