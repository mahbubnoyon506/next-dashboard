"use client";

import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import Modal from "../components/Modal";
import Loading from "../components/Loading";

interface User {
  id: number;
  name: string;
  email: string;
  company: { name: string };
  phone: string;
  website: string;
  address: { city: string; street: string };
}

export default function UsersPage() {
  const {
    data: users,
    loading,
    error,
  } = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  if (loading) return <Loading />;
  if (error)
    return <p className="text-red-500">Failed to load users: {error}</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Users</h1>

      <div className="overflow-x-auto max-w-[330px] sm:max-w-full bg-[#3C3C3C] rounded-xl shadow">
        <table className="w-full border-collapse">
          <thead className="bg-[#1F2020]">
            <tr>
              <th className="text-left px-4 py-4">Name</th>
              <th className="text-left px-4 py-4">Email</th>
              <th className="text-left px-4 py-4">Company</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-[#1F2020] cursor-pointer"
                onClick={() => setSelectedUser(user)}
              >
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User Details Modal */}
      <Modal isOpen={!!selectedUser} onClose={() => setSelectedUser(null)}>
        {selectedUser && (
          <div className="space-y-2">
            <h2 className="text-xl font-bold">{selectedUser.name}</h2>
            <p className="text-gray-600">{selectedUser.email}</p>
            <p className="text-gray-600">{selectedUser.phone}</p>
            <p className="text-gray-600">{selectedUser.website}</p>
            <p className="text-gray-600">
              Company: {selectedUser.company.name}
            </p>
            <p className="text-gray-600">
              Address: {selectedUser.address.street},{" "}
              {selectedUser.address.city}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
