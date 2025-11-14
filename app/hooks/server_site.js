// "use server"

import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

// Server-side helper
export async function getCustomSession() {
  const session = await getServerSession(authOptions)

  return {
    session,
    isAuthenticated: !!session,
    isAdmin: session?.user?.role === "admin",
    isInstructor: session?.user?.role === "instructor",
    isUser: session?.user?.role === "user",
  }
}
