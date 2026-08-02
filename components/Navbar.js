"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSession, signIn, signOut } from 'next-auth/react'

const Navbar = ({ className = '' }) => {
    const { data: session } = useSession()


    return (
        <nav className={`bg-black w-full text-white py-3 justify-between flex px-8 items-center sticky top-0 z-50 ${className}`}>
            <div className="logo font-bold text-2xl flex items-center gap-2">
                <Image src="/tea.gif" alt="" width={40} height={40} />
                <span>GetMeaChai</span>
            </div>
            {session && (<>
                <ul className='flex gap-8'>
                    <Link href={'/explore'}>Explore</Link >
                    <button
                        type="button"
                        className='text-red-500 cursor-pointer hover:text-zinc-600'
                        onClick={() => signOut({ callbackUrl: '/' })}
                    >
                        Logout
                    </button>
                </ul>
            </>)}
            {!session && (<>
                
                <Link href={"/login"}>
                    <button type="button" className=" bg-white to-white   focus:outline-none text-md cursor-pointer  font-bold rounded-full  px-6 py-3 text-center leading-5 text-black w-fit   ">Login</button>
                </Link>
            </>)}

        </nav>
    )
}

export default Navbar
