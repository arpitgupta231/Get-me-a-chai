"use client"
import Image from "next/image";
import { useRouter } from "next/navigation";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { TextAnimate } from "@/components/ui/text-animate";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { AnimatedList, AnimatedListItem } from "@/components/ui/animated-list";
import { ShineBorder } from "@/components/ui/shine-border";
import { NeonGradientCard } from "@/components/ui/neon-gradient-card";
import { PenLine, Share2, Coins } from "lucide-react";

const steps = [
  {
    icon: PenLine,
    title: "Create Your Page",
    description: "Set up your crowdfund in minutes. Add your story, set a goal, and upload images.",
  },
  {
    icon: Share2,
    title: "Share with Fans",
    description: "Share your page with your audience. Let your fans support you directly.",
  },
  {
    icon: Coins,
    title: "Get Funded",
    description: "Receive donations from your supporters. Track progress in real time.",
  },
];

export default function Home() {
  const router = useRouter()
  return (
    <>
      <section className="relative overflow-hidden bg-zinc-950 min-h-[92vh] flex flex-col items-center">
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
        <div className="relative z-10 text-white flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
          <div className="w-full max-w-3xl font-extrabold text-5xl sm:text-6xl md:text-7xl mb-6 mt-20">
            <TypewriterEffect
              words={[
                { text: "Support", className: "text-white" },
                { text: "Creators,", className: "text-white" },
                { text: "One", className: "text-white" },
                { text: "Chai", className: "text-amber-400" },
                { text: "at", className: "text-white" },
                { text: "a", className: "text-white" },
                { text: "Time", className: "text-white" },
              ]}
            />
          </div>
          <p className="text-zinc-400 text-lg sm:text-xl max-w-xl mb-10">
            A Crowdfunding Platform for Creators. Get funded by your fans and followers. Start Now!
          </p>
          <div className="flex gap-4">
            <button
              type="button"
              className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20"
              onClick={() => router.push("/login")}
            >
              Start Now
            </button>
            <button
              type="button"
              className="bg-linear-to-tr from-amber-500 to-amber-700 text-zinc-900 font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-130 transition-all duration-300 cursor-pointer shadow-lg shadow-amber-400/20"
              onClick={() => router.push("/explore")}
            >
              Discover
            </button>
          </div>
        </div>
      </section>

      <div className="h-0.5 bg-zinc-800" />
             
      <section className="relative bg-black overflow-hidden py-24 px-4 pt-14">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.08}
          duration={4}
          repeatDelay={1}
          className="text-amber-500 [mask-image:radial-gradient(600px_circle_at_center,white,transparent_80%)]"
        />
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex justify-center mb-6">
            <AnimatedShinyText shimmerWidth={120} className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-1.5 text-sm text-amber-400/80">
              <span>Support Creators, One Chai at a Time</span>
            </AnimatedShinyText>
          </div>
          <TextAnimate
            as="h1"
            animation="blurInUp"
            by="word"
            className="text-center font-bold text-3xl sm:text-4xl text-white mb-10"
          >
            Your Fans can buy you a Chai
          </TextAnimate>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-auto lg:auto-rows-[20rem]">
            {/* Hero card — Crowdfunding (spans 2 cols) */}
            <BlurFade delay={0} inView>
              <div className="group relative col-span-1 lg:col-span-2 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col sm:flex-row gap-6 transition-all duration-300 hover:border-zinc-600 hover:bg-zinc-800/50 h-full">
                <div className="flex-1 flex flex-col justify-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
                    <Coins className="w-6 h-6 text-amber-400" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-semibold text-zinc-300 text-xl">Crowdfunding</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">Launch your campaign and let your fans fund your dream.</p>
                </div>
                <div className="flex-1 flex items-center justify-center min-w-0">
                  <AnimatedList delay={2500} className="w-full max-w-[220px]">
                    <AnimatedListItem>
                      <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-2 text-xs backdrop-blur-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-400 shrink-0 animate-pulse" />
                        <span className="text-zinc-400 truncate">Rahul bought a Chai</span>
                      </div>
                    </AnimatedListItem>
                    <AnimatedListItem>
                      <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-2 text-xs backdrop-blur-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-400 shrink-0 animate-pulse" />
                        <span className="text-zinc-400 truncate">Priya supported</span>
                      </div>
                    </AnimatedListItem>
                    <AnimatedListItem>
                      <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-2 text-xs backdrop-blur-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-400 shrink-0 animate-pulse" />
                        <span className="text-zinc-400 truncate">Amit sent 5 Chais</span>
                      </div>
                    </AnimatedListItem>
                    <AnimatedListItem>
                      <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-2 text-xs backdrop-blur-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-400 shrink-0 animate-pulse" />
                        <span className="text-zinc-400 truncate">Sara backed you</span>
                      </div>
                    </AnimatedListItem>
                  </AnimatedList>
                </div>
                <ShineBorder shineColor={["#f59e0b", "#fbbf24", "#d97706"]} duration={8} borderWidth={1} />
              </div>
            </BlurFade>

            {/* Self-Funded card */}
            <BlurFade delay={0.15} inView>
              <NeonGradientCard
                className="h-full neon-gradient-card"
                borderSize={1}
                borderRadius={16}
                neonColors={{ firstColor: "#f59e0b", secondColor: "#fbbf24" }}
              >
                <div className="h-full w-full flex flex-col items-center justify-center gap-4 ">
                  <Image src="/man.gif" width={80} height={80} alt="" />
                  <p className="font-semibold text-amber-400 text-lg text-center">Self-Funded</p>
                  <p className="text-white/85 text-sm text-center">Start small, fund yourself.</p>
                </div>
              </NeonGradientCard>
            </BlurFade>

            {/* Find Investors card */}
            <BlurFade delay={0.3} inView>
              <div className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:border-zinc-600 hover:bg-zinc-800/50 h-full">
                <ShineBorder shineColor={["#f59e0b", "#fbbf24", "#d97706"]} duration={8} borderWidth={1} />
                <Image src="/coin.gif" width={80} height={80} alt="" className="relative z-10" />
                <p className="relative z-10 font-semibold text-zinc-300 text-lg text-center">Find Investors</p>
                <p className="relative z-10 text-zinc-500 text-xs text-center">Connect with backers who believe in your vision.</p>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      <div className="h-0.5 bg-zinc-800" />

      <div className="relative py-20 px-4 overflow-hidden ">
        <DotPattern
          className="opacity-30 [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)]"
          glow={false}
          width={24}
          height={24}
          cr={1}
        />
        <div className="relative z-10">
          <TextAnimate
            as="h1"
            animation="blurInUp"
            by="word"
            className="text-center font-bold text-3xl sm:text-4xl text-white mb-12"
          >
            How it Works
          </TextAnimate>
          <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <BlurFade key={step.title} delay={index * 0.15} inView>
                <MagicCard
                  className="w-72 p-10 bg-zinc-900/50 border-zinc-800 rounded-2xl transition-all duration-300 hover:border-zinc-600 hover:bg-zinc-800/50"
                  gradientColor="rgba(245, 158, 11, 0.15)"
                  gradientFrom="#f59e0b"
                  gradientTo="#d97706"
                  gradientSize={180}
                >
                  <div className="flex flex-col items-center text-center gap-6">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
                        <step.icon className="w-8 h-8 text-amber-400" strokeWidth={1.8} />
                      </div>
                      <span className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-amber-500 text-zinc-950 text-sm font-bold flex items-center justify-center">
                        {index + 1}
                      </span>
                    </div>
                    <h3 className="font-bold text-zinc-200 text-2xl">{step.title}</h3>
                    <p className="text-zinc-400/85 text-md leading-relaxed">{step.description}</p>
                  </div>
                  <BorderBeam
                    size={40}
                    duration={6}
                    delay={index * 1.5}
                    colorFrom="#f59e0b"
                    colorTo="#d97706"
                    borderWidth={1.5}
                  />
                </MagicCard>
              </BlurFade>
            ))}
          </div>
        </div>
      </div>

      <div className="h-0.5 bg-zinc-800" />

      <div className="py-16 pb-20 flex flex-col gap-6 items-center">
        <h1 className="text-center font-bold text-4xl sm:text-5xl text-white">Learn More about Us</h1>
        <button
          type="button"
          className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20"
          onClick={() => router.push("/about")}
        >
          About Us
        </button>
      </div>
    </>
  );
}
