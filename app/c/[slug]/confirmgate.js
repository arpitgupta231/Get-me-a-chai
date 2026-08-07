"use client"
import React from 'react'
import { IoMdClose } from "react-icons/io";
import { useRouter } from 'next/navigation';

const ConfirmGate = ({ onConfirm }) => {
    const router = useRouter()
    return (
        <div className="fixed inset-0 z-999 flex items-center justify-center backdrop-blur-md px-4 flex-col">

            {/* Glassmorphic card */}
            <div className="  w-[50vw] min-h-[50vh] rounded-2xl border border-white/10
                      bg-black backdrop-blur-xl shadow-[0_8px_64px_rgba(0,0,0,0.6)]
                      p-2 md:p-8 flex flex-col  justify-center text-center
                      animate-gate-in ">
                {/* Title */}
                <div className="head flex items-center justify-center w-full mb-3">
                    <span className="text-2xl font-extrabold text-white tracking-tight">
                        Before You Proceed
                    </span>
                    <button onClick={()=>{router.push('/')}} className='hover:bg-zinc-800 rounded-2xl cursor-pointer ml-auto p-px'>
                        <IoMdClose size={30} />
                    </button>   
                </div>

                {/* Disclaimer text */}
                <p className="text-[0.92rem] leading-7 text-white/65  mb-1.5">
                    We only provide <span className="text-amber-400 font-semibold">trusted and verified</span> crowdfund
                    programs on this platform. However, before making any contribution, we strongly encourage you to:
                </p>

                <ul className="text-left text-[0.88rem] leading-7 text-white/55  ">
                    <li className="flex items-baseline gap-2.5 ">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>Review the <span className="text-white/80 font-medium">About</span> section of the crowdfund listed below to understand the campaign&apos;s purpose.</span>
                    </li>
                    <li className="flex items-baseline  gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>Check the <span className="text-white/80 font-medium">Social links</span> and verify the authenticity of the creator.</span>
                    </li>
                    <li className="flex items-baseline  gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>Contribute only after you are personally satisfied with the legitimacy of the campaign.</span>
                    </li>
                </ul>

                <p className="text-[0.72rem] text-white/30 mt-4">
                    By continuing, you acknowledge that you have read and understood these terms.
                </p>
                


            </div>
                {/* Confirm button */}
                <button
                    onClick={onConfirm}
                    className=" py-3 text-base font-bold rounded-xl border-none cursor-pointer
                     bg-linear-to-br from-white to-zinc-500 text-black
                     shadow-[0_4px_24px_rgba(228, 216, 197, 0.4)]
                     transition-all duration-200
                     hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(228, 216, 197, 0.4)]
                     active:translate-y-0
                     w-[49vw] mt-3"
                >
                    I Understand, Continue
                </button>
        </div>
    )
}

export default ConfirmGate
