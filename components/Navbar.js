"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useSession, signIn, signOut } from 'next-auth/react'
import { CiGift } from "react-icons/ci";
import { LayoutDashboard, LogOut, User } from 'lucide-react'
import { GooeyInput } from './ui/gooey-input'

const Navbar = ({ className = '' }) => {
    const { data: session } = useSession()
    const router = useRouter()
    const pfp = session?.user?.name
        ? `/api/users/${encodeURIComponent(session.user.name)}/avatar`
        : '/defaultpfp.png'
    const [isOpen, setIsOpen] = useState(false);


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
                    <GooeyInput placeholder="Search"/>
                    <button className="flex gap-2 cursor-pointer  text-xs font-semibold tracking-widest uppercase text-amber-400 bg-amber-400/12 border border-amber-400/25 px-4 py-1.5 rounded-full hover:brightness-120" onClick={()=>{router.push('/c/create')}}>
                         <CiGift size={15}/> create a Crowdfund
                    </button>
                    <button type="button" onClick={() => router.push('/explore')}>Explore</button>
                    <div
                        className="relative"
                        onMouseEnter={() => setIsOpen(true)}
                        onMouseLeave={() => setIsOpen(false)}
                    >
                        <button
                            type="button"
                            className="cursor-pointer"
                            onClick={() => setIsOpen((open) => !open)}
                        >
                            <Image src={pfp} width={38} height={38} className="rounded-full transition-all duration-200 ease-in" alt="Profile Picture" />
                        </button>

                        {isOpen && (
                            <>
                            <div className="absolute right-0 top-9 h-3 w-64" />
                            <div className="absolute right-0 top-12 flex w-64 flex-col gap-1 overflow-hidden rounded-2xl border border-white/18 bg-zinc-950/55 px-2 py-2 text-sm shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl backdrop-saturate-150 before:pointer-events-none before:absolute before:inset-px before:rounded-[15px] before:border before:border-white/8 before:bg-[linear-gradient(135deg,rgba(255,255,255,0.12),transparent_38%,rgba(255,255,255,0.04))] before:content-[''] animate-[fadeIn_0.15s_ease-out]" 
                            >
                                <button type="button" onClick={() => router.push('/dashboard')} className="relative z-10 flex h-11 w-full items-center gap-3 rounded-xl px-3 text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer font-semibold">
                                     <LayoutDashboard size={17} strokeWidth={2.2} />
                                     <span>Dashboard</span>
                                </button>
                                <button type="button" className="relative z-10 flex h-11 w-full items-center gap-3 rounded-xl px-3 text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer font-semibold" 
                                onClick={() => {router.push(`/${session?.user?.name}`)}}>
                                    <User size={17} strokeWidth={2.2} />
                                    <span>Profile</span>
                                </button>
                                <div className="relative z-10 my-1 h-px bg-white/10" />
                                <button type="button" onClick={() => signOut({ callbackUrl: '/' })} className="relative z-10 flex h-11 w-full items-center gap-3 rounded-xl px-3 text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300 cursor-pointer font-bold">
                                    <LogOut size={17} strokeWidth={2.2} />
                                    <span>Logout</span>
                                </button>
                            </div>
                            </>
                        )}
                    </div>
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
