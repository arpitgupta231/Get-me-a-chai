"use client"
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router=useRouter()
  return (
    <>
    <div className="text-white flex flex-col justify-center items-center min-h-[44vh] mt-10 mb-3">
      <div className="font-extrabold text-6xl mb-4 mt-10 flex gap-2 items-center
      ">Buy Me a Chai <Image src="/tea.gif" alt="" width={88} height={88} /></div>
      <p className="text-zinc-600 text-lg">A Crowdfunding Platform for Creators. Get funded by your fans and followers. Start Now!!</p>
      <div className="my-10 space-x-3">
        <button
              type="button"
              className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20" onClick={()=>{router.push('/login')}}
            >
              Start Now
            </button>
        <button
              type="button"
              className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20" onClick={()=>{router.push('/about')}}
            >
              Read more..
            </button>
      </div>
    </div>
    <div className="h-0.5 bg-zinc-400 "></div>
    <div className="text-white my-6 pb-16 ">
      <h1 className="py-5 text-center font-bold text-4xl">Your Fans can buy you a Chai</h1>
      <div className="items flex container w-fit mx-auto gap-12 my-5">
        <div className="item w-70 p-8 flex items-center flex-col gap-6 border-zinc-600 border-2 rounded-2xl hover:bg-zinc-800 transition-all duration-300 ease-in">
          <Image src="/man.gif" width={100} height={100} alt=""/>
          <p className="font-semibold text-zinc-300 text-2xl">Self-Funded</p>
        </div>
        <div className="item w-70 p-8 flex items-center flex-col gap-6 border-zinc-600 border-2 rounded-2xl hover:bg-zinc-800 transition-all duration-300 ease-in">
          <Image src="/coin.gif" width={100} height={100} alt=""/>
          <p className="font-semibold text-zinc-300 text-2xl text-center">Find Investors for Your Idea</p>
        </div>
        <div className="item w-70 p-8 flex items-center flex-col gap-6 border-zinc-600 border-2 rounded-2xl hover:bg-zinc-800 transition-all duration-300 ease-in">
          <Image src="/group.gif" width={100} height={100} alt=""/>
          <p className="font-semibold text-zinc-300 text-2xl">Crowdfunding</p>
        </div>
      </div>
    </div>
    <div className="h-0.5 bg-zinc-400"></div>
    <div className="py-7 pb-20 flex flex-col gap-5 items-center">
      <h1 className="py-5 text-center font-bold text-6xl">Learn More about Us</h1>
      
        <button
              type="button"
              className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20" onClick={()=>{router.push('/about')}}
            >
              About Us
            </button>
      
    </div>
    </>
  );
}
