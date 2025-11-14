"use client";

import { signOut } from "next-auth/react";

export default function LogOut() {
  return (
    <div className="mt-3 text-center">
      <button
        onClick={() =>
          signOut({
            callbackUrl: "/signin", // 👈 redirect after logout
          })
        }
        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer"
      >
        Sign Out
      </button>
    </div>
  );
}
