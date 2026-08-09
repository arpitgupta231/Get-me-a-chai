"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSession, signIn, signOut } from 'next-auth/react'
import { CiGift } from "react-icons/ci";

const Navbar = ({ className = '' }) => {
    const { data: session } = useSession()
    const router = useRouter()


    return (
        <nav className={`bg-black w-full text-white py-3 justify-between flex px-8 items-center sticky top-0 z-50 ${className}`}>
            <button type='button' className="cursor-pointer" onClick={() => {
                router.push('/')
            }}>
                <div className="logo font-bold text-2xl flex items-center gap-2">
                    <Image src="/tea.gif" alt="" width={40} height={40} />
                    <span>GetMeaChai</span>
                </div>
            </button>
            {session && (<>
                <ul className='flex gap-8 items-center'>
                    <button className="flex gap-2 cursor-pointer text-xs font-semibold tracking-widest uppercase text-amber-400 bg-amber-400/12 border border-amber-400/25 px-4 py-1.5 rounded-full hover:brightness-120" onClick={()=>{router.push('/c/create')}}>
                         <CiGift size={15}/> create a Crowdfund
                    </button>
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
                <button
                    type="button"
                    className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-6 py-2 text-lg hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20" onClick={() => { router.push('/login') }}
                >
                    Login
                </button>

            </>)}

        </nav>
    )
}

export default Navbar
