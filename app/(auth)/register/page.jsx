import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import RegisterForm from '@/componets/RegisterForm'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

export default async function RegisterPage() {
  // Check if user is already authenticated
  const session = await getServerSession(authOptions)
  
  if (session) {
    redirect('/') // Redirect to dashboard if already logged in
  }

  return (
    <div className="h-[80vh] bg-white flex flex-col justify-center  sm:px-6 lg:px-8 ">
      
      <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-md">
        <RegisterForm />
      </div>
    </div>
  )
}