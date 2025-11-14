import Image from 'next/image'
import profile from '../../public/profile.png'
// import { getCustomSession } from '../hooks/server_site'
// import LogOut from '@/components/LogOut'
import { redirect } from 'next/navigation'
import { getCustomSession } from '../hooks/server_site'
import LogOut from '@/componets/LogOut'

export default async function Profile() {
    const {session} = await getCustomSession()
    
    if(!session?.user){
      redirect('/signin')
    }

  return (
    <div className="w-full min-h-screen mt-26 px-[9%]">
      <div className='flex gap-10 justify-around'>
        <div className='w-[30%] flex flex-col items-center justify-center border-1 border-blue-200 py-10 rounded-2xl shadow-lg bg-blue-100'>
            <div className='border-2 border-blue-600 w-[125px] h-[125px] rounded-[50%]'>
                <Image width={120} height={120} src={profile}alt='proflie' />
            </div>
            <div className='mt-5 text-gray-800 flex flex-col items-center'>
                <h2 className='font-semibold mt-2'>{session?.user?.name}</h2>
                <h3 className='mt-2'>{session?.user?.email}</h3>
                <LogOut />
            </div>
        </div>
        <div className='w-[30%] flex flex-col items-center justify-center border-1 border-blue-200 py-10 rounded-2xl shadow-lg bg-blue-100'>Classes</div>
        <div className='w-[30%] flex flex-col items-center justify-center border-1 border-blue-200 py-10 rounded-2xl shadow-lg bg-blue-100'>Noticed</div>
      </div>
    </div>
  )
}
