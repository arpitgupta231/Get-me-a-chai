"use client"
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";

export default function Home() {
  const router = useRouter()
  return (
    <>
      <section className="relative overflow-hidden bg-zinc-950 h-[90vh] flex flex-col  items-center r  ">
        <DottedGlowBackground
          className="pointer-events-none absolute inset-0 z-0 mask-radial-to-90% mask-radial-at-center opacity-70"
          opacity={1}
          gap={10}
          radius={1.6}
          color="rgba(245, 158, 11, 0.35)"
          glowColor="rgba(245, 158, 11, 0.9)"
          darkColor="rgba(245, 158, 11, 0.35)"
          darkGlowColor="rgba(245, 158, 11, 0.9)"
          backgroundOpacity={0}
          speedMin={0.3}
          speedMax={1.6}
          speedScale={1}
        />
        <div className="relative z-10 text-white flex flex-col justify-center items-center min-h-[44vh] mt-20">
          <div className=" w-[60%] font-extrabold text-6xl mb-4 mt-10 flex gap-2 items-center"><TypewriterEffect words={[
            {
              text: "Support",
              className: "text-white",
            },
            {
              text: "Creators,",
              className: "text-white",
            },
            {
              text: "One",
              className: "text-white",
            },
            {
              text: "Chai",
              className: "text-amber-400 dark:text-amber-400 ",
            },
            {
              text: "at",
              className: "text-white",
            },
            {
              text: "a",
              className: "text-white",
            },
            {
              text: "Time",
              className: "text-white",
            },
          ]}  /> 
          </div>
          <p className="text-zinc-400 text-lg">A Crowdfunding Platform for Creators. Get funded by your fans and followers. Start Now!!</p>
          <div className="my-10 space-x-3">
            <button
              type="button"
              className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20" onClick={() => { router.push('/login') }}
            >
              Start Now
            </button>
            <button
              type="button"
              className="bg-linear-to-tr from-amber-500 to-amber-700 text-zinc-900 font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-130 transition-all duration-300 cursor-pointer shadow-lg shadow-amber-400/20" onClick={() => { router.push('/explore') }}
            >
              Discover
            </button>
          </div>
        </div>
      </section>
      <div className="h-0.5 bg-zinc-400 "></div>
      <div className="text-white my-6 pb-16 ">
        <h1 className="py-5 text-center font-bold text-4xl">Your Fans can buy you a Chai</h1>
        <div className="items flex container w-fit mx-auto gap-12 my-5">
          <div className="item w-70 p-8 flex items-center flex-col gap-6 border-zinc-600 border-2 rounded-2xl hover:bg-zinc-800 transition-all duration-300 ease-in">
            <Image src="/man.gif" width={100} height={100} alt="" />
            <p className="font-semibold text-zinc-300 text-2xl">Self-Funded</p>
          </div>
          <div className="item w-70 p-8 flex items-center flex-col gap-6 border-zinc-600 border-2 rounded-2xl hover:bg-zinc-800 transition-all duration-300 ease-in">
            <Image src="/coin.gif" width={100} height={100} alt="" />
            <p className="font-semibold text-zinc-300 text-2xl text-center">Find Investors for Your Idea</p>
          </div>
          <div className="item w-70 p-8 flex items-center flex-col gap-6 border-zinc-600 border-2 rounded-2xl hover:bg-zinc-800 transition-all duration-300 ease-in">
            <Image src="/group.gif" width={100} height={100} alt="" />
            <p className="font-semibold text-zinc-300 text-2xl">Crowdfunding</p>
          </div>
        </div>
      </div>
      <div className="h-0.5 bg-zinc-400"></div>
      <div className="py-7 pb-20 flex flex-col gap-5 items-center">
        <h1 className="py-5 text-center font-bold text-6xl">Learn More about Us</h1>

        <button
          type="button"
          className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20" onClick={() => { router.push('/about') }}
        >
          About Us
        </button>

      </div>
    </>
  );
}
