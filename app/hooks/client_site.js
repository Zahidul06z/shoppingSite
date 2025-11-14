'use client'

import { useSession } from "next-auth/react"

// Client-side hook
export function useCustomSession() {
  const { data: session, status } = useSession()

  return {
    session,
    status,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
    isAdmin: session?.user?.role === "admin",
    isInstructor: session?.user?.role === "instructor",
    isUser: session?.user?.role === "user",
  }
}
