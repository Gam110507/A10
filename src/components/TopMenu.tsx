import Image from "next/image";
import TopMenuItem from "./TopMenuItem";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import { getServerSession } from "next-auth";
import Link from "next/link";

export default async function TopMenu() {
    const session = await getServerSession(authOptions) ;
    return(
        <div className="flex flex-row-reverse h-[50px] w-full bg-white border-t border-b border-t-gray-600 border-b-gray-600 fixed top-0 z-30 items-center" >
            <Image src='/img/logo.png' alt="logo" width={0} height={0} sizes="100vh" className="h-full w-auto"/>
            <TopMenuItem label="Booking" linkUrl="/booking"/>
            <div className="flex items-center absolute left-0 top-0 h-full">
            {
                session? <Link href="api/auth/signout"><div className='px-2 text-amber-900 text-sm'>
                    Sign-Out of {session.user?.name}</div></Link>
                : <Link href="api/auth/signin"><div className='px-2 text-amber-900 text-sm'>Sign-In</div></Link>
            }
            <Link href="/mybooking"><div className='px-2 text-amber-900 text-sm'>My Booking</div></Link>
            </div>
        </div>
    ) ;
}