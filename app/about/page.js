import React from 'react'
import Image from 'next/image'
import Link from 'next/link'


const About = () => {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="flex flex-col items-center justify-center min-h-[50vh] px-6 pt-16 pb-10 text-center">
        <div className="inline-flex items-center gap-2 bg-zinc-800/60 border border-zinc-700 rounded-full px-4 py-1.5 text-sm text-zinc-400 mb-6 backdrop-blur-sm">
          <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Empowering Creators Since 2026
        </div>
        <h1 className="font-extrabold text-5xl md:text-7xl leading-tight mb-5 bg-linear-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
          About Get Me a Chai
        </h1>
        <p className="max-w-2xl text-zinc-400 text-lg md:text-xl leading-relaxed">
          We&apos;re building the <span className="text-white font-semibold">largest crowdfunding ecosystem</span> for
          creators, developers, and dreamers — one chai at a time.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Image src="/tea.gif" alt="Chai" width={56} height={56} className="rounded-full border-2 border-zinc-700" />
          <Image src="/coin.gif" alt="Fund" width={56} height={56} className="rounded-full border-2 border-zinc-700" />
          <Image src="/group.gif" alt="Community" width={56} height={56} className="rounded-full border-2 border-zinc-700" />
        </div>
      </section>

      <div className="h-px bg-linear-to-r from-transparent via-zinc-600 to-transparent" />

      {/* ── Mission Section ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span className="bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Mission</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-4">
              Get Me a Chai isn&apos;t just another crowdfunding platform — it&apos;s a community‑driven launchpad
              where creators can rally support, showcase their vision, and turn ideas into reality.
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed">We provide a rich library of crowdfunding campaigns across
              categories — open source, art, music, community projects, startups, and more.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-linear-to-br from-amber-400/10 to-orange-500/5 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              {[
                { number: '10K+', label: 'Creators Funded' },
                { number: '2K+', label: 'Live Campaigns' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl p-6 text-center hover:border-zinc-600 transition-all duration-300"
                >
                  <p className="text-3xl font-extrabold bg-linear-to-b from-white to-zinc-400 bg-clip-text text-transparent">
                    {stat.number}
                  </p>
                  <p className="text-zinc-500 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-linear-to-r from-transparent via-zinc-600 to-transparent" />

      {/* ── How It Works ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          How It <span className="bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Works</span>
        </h2>
        <p className="text-zinc-500 text-center mb-14 text-lg max-w-xl mx-auto">
          Three simple steps to start receiving support from your community.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Create Your Account',
              description:
                'Sign up instantly using JWT‑based authentication or connect via OAuth providers like GitHub. Secure, fast, and hassle‑free.',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>
              ),
            },
            {
              step: '02',
              title: 'Launch a Campaign',
              description:
                'Set up your crowdfunding page with goals, descriptions, tiers, and media. Customize it to tell your story your way.',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
                </svg>
              ),
            },
            {
              step: '03',
              title: 'Get Funded',
              description:
                'Share your page, receive contributions from supporters worldwide, and withdraw funds securely to your linked account.',
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
                </svg>
              ),
            },
          ].map((item) => (
            <div
              key={item.step}
              className="group relative bg-zinc-900/60 backdrop-blur border border-zinc-800 rounded-2xl p-8 hover:border-zinc-600 hover:bg-zinc-900 transition-all duration-300"
            >
              <div className="absolute top-4 right-5 text-5xl font-extrabold text-zinc-800 group-hover:text-zinc-700 transition-colors select-none">
                {item.step}
              </div>
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-linear-to-br from-amber-400/20 to-orange-500/10 text-amber-400 mb-5">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-px bg-linear-to-r from-transparent via-zinc-600 to-transparent" />

      {/* ── Platform Features ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Platform <span className="bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Features</span>
        </h2>
        <p className="text-zinc-500 text-center mb-14 text-lg max-w-xl mx-auto">
          Everything you need to run a successful campaign, built into one platform.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Creator Dashboard',
              description:
                'Track contributions, manage supporters, update your campaign, and withdraw funds — all from a clean, intuitive dashboard.',
              tag: 'Management',
            },
            {
              title: 'Tiered Support',
              description:
                'Let supporters choose between multiple tiers — from buying a quick chai ☕ to becoming a premium backer with exclusive perks.',
              tag: 'Monetisation',
            },
            {
              title: 'Real‑Time Updates',
              description:
                'Post updates, milestones, and thank‑you notes to keep your supporters in the loop as your project progresses.',
              tag: 'Engagement',
            },
            {
              title: 'Community & Socials',
              description:
                'Integrate your social profiles, share campaign links, and build a dedicated community around your creative journey.',
              tag: 'Growth',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="group flex gap-5 bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-6 hover:border-zinc-600 hover:bg-zinc-900 transition-all duration-300"
            >
              <div className="shrink-0 mt-1">
                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-linear-to-r from-amber-500/20 to-orange-500/10 text-amber-400 border border-amber-500/20">
                  {feature.tag}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-amber-100 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="h-px bg-linear-to-r from-transparent via-zinc-600 to-transparent" />

      {/* ── Values / Why Us ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Why <span className="bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Get Me a Chai</span>?
        </h2>
        <p className="text-zinc-500 text-center mb-14 text-lg max-w-xl mx-auto">
          We believe in a world where every creative idea deserves a chance to be funded.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Zero Platform Fees',
              description: 'We keep it simple — 0% platform fee on your first ₹1 Lakh raised. More money goes directly to creators.',
              gif: '/man.gif',
            },
            {
              title: 'Transparent Funding',
              description: 'Every transaction is tracked. Supporters can see exactly how their contributions are being utilised.',
              gif: '/coin.gif',
            },
            {
              title: 'Vibrant Community',
              description: 'Join a thriving network of creators and supporters who are passionate about building something amazing.',
              gif: '/group.gif',
            },
          ].map((value) => (
            <div
              key={value.title}
              className="bg-zinc-900/60 backdrop-blur border border-zinc-800 rounded-2xl p-8 text-center hover:border-zinc-600 hover:bg-zinc-900 transition-all duration-300"
            >
              <div className="flex justify-center mb-5">
                <Image
                  src={value.gif}
                  width={80}
                  height={80}
                  alt={value.title}
                  className="rounded-2xl"
                />
              </div>
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-px bg-linear-to-r from-transparent via-zinc-600 to-transparent" />

      {/* ── CTA Section ── */}
      <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-5">
          Ready to fund your next <span className="bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">big idea</span>?
        </h2>
        <p className="text-zinc-400 text-lg max-w-xl mb-10">
          Join thousands of creators already building with Get Me a Chai. It only takes a minute to get started.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Link href="/login">
            <button
              type="button"
              className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20"
            >
              Start Your Campaign
            </button>
          </Link>
          <Link href="/">
            <button
              type="button"
              className="bg-zinc-800 border border-zinc-700 text-white font-bold rounded-full px-8 py-3.5 text-lg hover:bg-zinc-700 transition-all duration-300 cursor-pointer"
            >
              Back to Home
            </button>
          </Link>
        </div>
      </section>
    </>
  )
}

export default About

export const metadata = {
  title: "About Get me a Chai",
  description: "This page tells about the mission for this web app,process for a user to register and crowfund his/her idea",
};