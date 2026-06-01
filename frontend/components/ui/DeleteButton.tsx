"use client";

import { deleteEmployee } from "@/services/employees";

interface DeleteButtonProps {
  userId: number;
  onDeleted: (userId: number) => void;
}

export default function DeleteButton({ userId, onDeleted }: DeleteButtonProps) {
  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await deleteEmployee(userId);
      onDeleted(userId);
    } catch (err) {
      console.error("Failed to delete user:", err);
      alert("Failed to delete user. They may be an admin.");
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="bg-red-500 px-3 py-2 rounded hover:bg-red-600 transition"
    >
      Delete
    </button>
  );
}
