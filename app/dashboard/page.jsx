import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { authOptions } from '../api/auth/[...nextauth]/route'

export default async function DashBoard() {
    const session = await getServerSession(authOptions)

    // if(session?.user?.role !== "admin"){
    //     redirect('/')
    // }

  return (
    <div className=" w-full min-h-screen  mt-22 px-[10%]">
      <div className='flex gap-5 items-center justify-center font-semibold'>
        <div className='border-1 border-blue-300 p-5'>
          <Link href={'/createcourse'}>Create New Course</Link>
        </div>
        <div className='border-1 border-blue-300 p-5'>
          <Link href={'/createcourse'}>Create New Course</Link>
        </div>
        <div className='border-1 border-blue-300 p-5'>
          <Link href={'/createcourse'}>Create New Course</Link>
        </div>
        <div className='border-1 border-blue-300 p-5'>
          <Link href={'/createcourse'}>Create New Course</Link>
        </div>
      </div>
    </div>
  )
}
