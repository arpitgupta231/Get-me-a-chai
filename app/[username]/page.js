"use client"
import React, { useState, use } from 'react'
import Image from 'next/image'
import { FaInstagram, FaYoutube } from "react-icons/fa";
import Link from 'next/link';
import { useSession } from 'next-auth/react';

const Username = ({ params }) => {
  const { username } = use(params)
  const [activeTab, setActiveTab] = useState('home')
  const [Posts, setPosts] = useState([])
  
  return (
    <>
      <div className='relative Cover w-full h-80'>
        <img src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4739115/2ed718e0112a490a9a9885f6f1ab98f4/eyJ3IjoxMjAwLCJ3ZSI6MX0%3D/8.jpg?token-hash=mS97D0mpIYZ4p9Re39s-NN26K2L8p7VIIQXMbd991Pc%3D&token-time=1788480000" className='w-full object-cover h-full' width={850} height={150} alt="" />
        <div className="pfp">
          <img src="https://i.pinimg.com/736x/ec/0e/f1/ec0ef171d9c4606b76c4a6217461409a.jpg" alt="" className='absolute -bottom-14 rounded-3xl left-25 border-1 border-zinc-600' width={120} height={120} />
        </div>
      </div>
      <div className="info w-full  mt-14 px-25 py-3 flex justify-between items-center ">
        <div className="data  ">
          <h1 className='font-bold text-xl'>@{username}</h1>
          <h1 className='font-bold text-2xl'>arpit</h1>
          <p className="bio text-sm">playbboi carti fan</p>
          <p className='text-zinc-500 font-semibold'>200 Posts</p>
          <div className="social w-fit flex gap 2 mt-1.5">
            <Link href={'https://www.instagram.com/arpit_guptaaa/'} className='p-2 rounded-full cursor-pointer hover:bg-zinc-800' target='blank' ><FaInstagram size={25} /></Link>
            <Link href={'https://www.instagram.com/arpit_guptaaa/'} className='p-2 rounded-full cursor-pointer hover:bg-zinc-800' target='blank' ><FaYoutube size={25} /></Link>

          </div>
        </div>
        <div className="buttons flex w-fit h-[25%] gap-4">
          <button
            type="button"
            className="bg-linear-to-r from-white to-zinc-400 text-black font-bold rounded-full px-5 py-3  hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg shadow-white/20"
          >
            Join for Free
          </button>
          <button
            type="button"
            className="bg-zinc-800 border border-zinc-700 text-white font-bold rounded-full px-5 py-3 hover:bg-zinc-700 transition-all duration-300 cursor-pointer"
          >
            See Subscriptions
          </button>
        </div>
      </div>
      <div className="h-px bg-zinc-600 mt-8 shadow-[0_4px_12px_0_rgba(0,0,0,0.5)]" />

      {/* ── Tabbed Drawer ── */}
      <section className="container mx-auto px-6 md:px-25 py-8">
        {/* Tab Buttons */}
        <div className="flex gap-1 bg-zinc-900 rounded-full p-1.5 w-fit mx-auto border border-zinc-800">
          {['home', 'about'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-10 py-2.5 rounded-full text-base font-semibold capitalize cursor-pointer transition-all duration-200
                ${activeTab === tab
                  ? 'bg-white text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="h-px bg-linear-to-r from-transparent via-zinc-700 to-transparent my-3" />

        {/* Tab Content */}
        <div className="mt-8 w-[80%] min-h-[50vh] px-16 container mx-auto flex flex-col justify-center">
          {activeTab === 'home' && (<>
            <div className="posts flex flex-col   w-full">
              {Posts.length > 0 && (<>
                {Posts.map((post) => {
                  <div className="post">

                  </div>
                })
                }
              </>)}
              <h1 className='font-semibold text-lg text-center text-zinc-500 '>No Posts Yet</h1>
            </div>
          </>
          )}

          {activeTab === 'about' && (
            <div className="space-y-8">
              {/* Bio */}
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-3">About @{username}</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Hey there! I&apos;m a passionate creator working on open-source projects, tech content, and community tools.
                  I started this page to connect with people who believe in what I&apos;m building. Your support — big or small —
                  helps me dedicate more time to creating and less time worrying.
                </p>
              </div>

              {/* What I Create */}
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-4">What I Create</h3>
                <div className="flex flex-wrap gap-2">
                  {['Open Source', 'Tech Content', 'Tutorials', 'Community Projects', 'Design', 'Music'].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 bg-zinc-800 border border-zinc-700 rounded-full text-sm text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Milestones */}
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-4">Milestones</h3>
                <div className="space-y-4">
                  {[
                    { milestone: '🏁 Page Created', date: 'Jan 2026' },
                    { milestone: '🎯 First 50 Supporters', date: 'Mar 2026' },
                    { milestone: '💰 ₹25,000 Raised', date: 'May 2026' },
                    { milestone: '🚀 100 Supporters', date: 'Jul 2026' },
                  ].map((m, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-zinc-300">{m.milestone}</span>
                      <span className="text-zinc-600 text-sm">{m.date}</span>
                    </div>
                  ))}
                </div>
              </div>
              
            </div>
          )}
        </div>
      </section>

    </>
  )
}

export default Username