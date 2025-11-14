"use client"
import { signIn } from "next-auth/react"
import Image from "next/image"
import Google from '../public/google.png'

export default function SignInGoogle() {
const handleGoogleLogin = (e) => {
  e.preventDefault()
  signIn("google", { callbackUrl: "/" })
}



  return (
    <div className="flex items-center justify-center gap-2 border-1 rounded-md py-0.5 bg-green-500">
        <Image src={Google} width={30} height={30} alt="logo" />
      <button className="cursor-pointer text-white" onClick={handleGoogleLogin}>Sign in with Google</button>
    </div>
  )
}
