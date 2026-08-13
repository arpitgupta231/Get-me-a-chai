"use client"
import React, { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Dashboard from '@/components/Dashboard'
import ImageDrawer from '@/components/ImageDrawer'
import ConfirmGate from './confirmgate'
import useRouter from 'next/navigation'

const Crowdfund = () => {
  const params = useParams()
  const slug = params.slug

  const [gateConfirmed, setGateConfirmed] = useState(false)
  const [formData, setFormData] = useState({ name: '', amount: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Data from DB
  const [crowdfundData, setCrowdfundData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // ── Fetch crowdfund data from API ────────────────────────────
  useEffect(() => {
    if (!slug) return
    const fetchData = async () => {
      try {
        setLoading(true)
        const res = await fetch(`/api/crowdfund?slug=${encodeURIComponent(slug)}`)
        const data = await res.json()
        if (!res.ok) {
          setError(data.error || 'Campaign not found.')
          return
        }
        setCrowdfundData(data)
      } catch (err) {
        console.error('Failed to fetch crowdfund:', err)
        setError('Failed to load campaign.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [slug])

  const progressPercent = crowdfundData
    ? Math.min((crowdfundData.raisedAmount / crowdfundData.goalAmount) * 100, 100)
    : 0

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.amount) return
    setIsSubmitting(true)

    try {
      const res = await fetch(`/api/crowdfund/${encodeURIComponent(slug)}/donate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name, amount: Number(formData.amount) }),
      })
      const data = await res.json()

      if (!res.ok) {
        alert(data.error || 'Donation failed.')
        return
      }

      // Update local state so UI reflects the new donation instantly
      setCrowdfundData((prev) => ({
        ...prev,
        raisedAmount: prev.raisedAmount + Number(formData.amount),
        donations: [data.donation, ...(prev.donations || [])].slice(0, 7),
      }))

      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
      setFormData({ name: '', amount: '' })
    } catch (err) {
      console.error('Donation error:', err)
      alert('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // ── Loading state ───────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-3 border-amber-400/30 border-t-amber-400 rounded-full animate-spin" />
          <p className="text-white/40 text-sm font-medium">Loading campaign…</p>
        </div>
      </div>
    )
  }

  // ── Error state ─────────────────────────────────────────────
  if (error || !crowdfundData) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="text-5xl">😕</div>
          <h2 className="text-2xl font-bold text-white">Campaign Not Found</h2>
          <p className="text-white/50 text-sm max-w-sm">
            {error || 'The campaign you\'re looking for doesn\'t exist or has been removed.'}
          </p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2.5 text-sm font-semibold text-amber-400 bg-amber-400/10 border border-amber-400/25
                        rounded-xl transition-all duration-200 hover:bg-amber-400/20 no-underline">
            ← Go Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* ── Disclaimer Gate ────────────────────────────────────── */}
      {!gateConfirmed && (
        <ConfirmGate onConfirm={() => setGateConfirmed(true)} />
      )}

      <div className={`w-full min-h-screen flex flex-col items-start transition-all duration-700 ${gateConfirmed ? 'opacity-100 blur-0' : 'opacity-30 blur-sm pointer-events-none select-none'}`}>

        {/* ── Blurred Background Hero ─────────────────────────────── */}
        <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
          <Image
            src="/crowdfund-default-bg.png"
            alt="Crowdfund cover"
            fill
            priority
            className="object-cover blur-[6px] brightness-55 scale-108"
            sizes="100vw"
          />

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 z-1 "
            style={{
              background: 'linear-gradient(to bottom, rgba(9,9,11,0.15) 0%, rgba(9,9,11,0.85) 85%, rgba(9,9,11,1) 100%)'
            }}
          />

          {/* Hero inner — two columns: left content + right dashboard */}
          <div className="relative z-2 w-full max-w-7xl mx-auto px-8 md:px-16 pb-22
                        flex flex-col md:flex-row items-center pt-3.5 gap-8">

            {/* Left: heading, progress, form */}
            <div className="flex-[1.2] flex flex-col items-start gap-2 animate-fade-up">

              <span className="inline-block text-[0.8rem] font-semibold tracking-widest uppercase text-amber-400 bg-amber-400/12 border border-amber-400/25 px-4 py-1.5 rounded-full ">
                🤝 Crowdfund
              </span>

              <h1 className="text-5xl font-extrabold leading-[1.15] tracking-tight text-white"
                style={{ textShadow: '0 2px 24px rgba(0,0,0,0.5)' }}>
                {crowdfundData.title}
              </h1>

              {/* Progress bar */}
              <div className="w-full max-w-120">
                <div className="h-2 rounded-full bg-white/12 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-amber-500 to-red-500 transition-all duration-1000 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between items-baseline mt-3">
                  <span className='text-lg font-bold text-amber-400'>₹{crowdfundData.raisedAmount.toLocaleString('en-IN')} <span className="text-xs font-semibold text-white/50 uppercase">Raised</span></span>
                  <span className='text-lg font-bold text-red-500 '>₹{crowdfundData.goalAmount.toLocaleString('en-IN')} <span className="text-xs font-semibold uppercase">Goal</span></span>
                </div>
              </div>

              {/* Donation form */}
              <div className="w-full max-w-120 animate-fade-up-delay-1 p-5 border border-zinc-700 rounded-xl bg-zinc-900/70">
                <h2 className="text-xl font-bold text-white">Make a Contribution</h2>
                <p className="text-sm text-white/50 mb-3">Every drop fills the ocean</p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-2.5  ">
                  {/* Name input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-name" className="text-xs font-semibold text-white/55 uppercase tracking-wide">
                      Your Name
                    </label>
                    <input
                      id="cf-name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-white/6 border border-white/12 rounded-xl px-4 py-2 text-base text-white outline-none
                               placeholder:text-white/28
                               focus:border-amber-500 focus:ring-3 focus:ring-amber-500/15 focus:bg-white/8
                               transition-all duration-250"
                    />
                  </div>

                  {/* Amount input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-amount" className="text-xs font-semibold text-white/55 uppercase tracking-wide">
                      Amount (₹)
                    </label>
                    <input
                      id="cf-amount"
                      name="amount"
                      type="number"
                      min="1"
                      placeholder="Enter amount"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                      className="bg-white/6 border border-white/12 rounded-xl px-4 py-2 text-base text-white outline-none
                               placeholder:text-white/28
                               focus:border-amber-500 focus:ring-3 focus:ring-amber-500/15 focus:bg-white/8
                               transition-all duration-250"
                    />
                  </div>

                  {/* Quick-pick amounts */}
                  <div className="flex gap-2 flex-wrap">
                    {[50, 100, 200, 500].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        className="flex-1 w-fit py-2 px-1 text-sm font-semibold text-white/70
                                 bg-white/6 border border-white/10 rounded-[0.6rem] cursor-pointer
                                 transition-all duration-200
                                 hover:bg-amber-500/15 hover:border-amber-500/40 hover:text-amber-400 hover:-translate-y-0.5"
                        onClick={() => setFormData({ ...formData, amount: String(amt) })}
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-2.5 text-base font-bold rounded-xl border-none cursor-pointer
                              transition-all duration-200
                              shadow-[0_4px_24px_rgba(245,158,11,0.25)]
                              hover:not-disabled:-translate-y-0.5 hover:not-disabled:shadow-[0_8px_32px_rgba(245,158,11,0.35)]
                              active:not-disabled:translate-y-0
                              ${submitted
                        ? 'bg-linear-to-br from-white to-zinc-500 text-black shadow-[0_4px_24px_#504f4c85.]'
                        : 'bg-linear-to-br from-amber-400 to-amber-600 text-black'}
                              ${isSubmitting ? 'opacity-70 cursor-wait' : ''}`}
                  >
                    {isSubmitting
                      ? 'Processing…'
                      : submitted
                        ? '✓ Thank you!'
                        : 'Contribute Now'}
                  </button>
                </form>
              </div>
            </div>

            {/* Right: Recent Donations Dashboard */}
            <Dashboard donations={crowdfundData.donations || []} isLive={crowdfundData.isLive} className="self-start" />
          </div>
        </div>

        {/* ── About Section + Image Viewer (side by side below hero) ─── */}
        <section className="w-full max-w-225 px-8 md:px-16 py-16 animate-fade-up-delay-2">
          <div className="flex flex-col md:flex-row gap-10">
            {/* Left: About text */}
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2
                           before:content-[''] before:inline-block before:w-1 before:h-6 before:bg-linear-to-b before:from-amber-500 before:to-red-500 before:rounded-sm">
                About This Campaign
              </h2>
              <p className="text-base leading-7 text-white/65">
                {crowdfundData.bio || <span className="italic text-white/30">No description provided.</span>}
              </p>

              {/* Campaign meta */}
              {crowdfundData.owner && (
                <div className="flex gap-8 mt-6 pt-5 border-t border-zinc-800">
                  <div>
                    <div className="text-[0.65rem] font-semibold text-white/30 uppercase tracking-wide mb-1">Campaign by</div>
                    <div className="text-sm font-medium text-white/70">{crowdfundData.owner.username || crowdfundData.owner.name || '—'}</div>
                  </div>
                  {crowdfundData.endDate && (
                    <div>
                      <div className="text-[0.65rem] font-semibold text-white/30 uppercase tracking-wide mb-1">Ends on</div>
                      <div className="text-sm font-medium text-white/70">
                        {new Date(crowdfundData.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Campaign Images */}
            <ImageDrawer images={crowdfundData.images || []} />
          </div>
        </section>
      </div>
    </>
  )
}

export default Crowdfund
