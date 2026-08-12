"use client"
import React, { useState } from 'react'
import slugify from 'slugify'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'

const PHASES = [
  { id: 1, label: "Details",  icon: "✏️" },
  { id: 2, label: "Preview",  icon: "👁️" },
  { id: 3, label: "Publish",  icon: "📋" },
  { id: 4, label: "Live",     icon: "🚀" },
]

const CreateCrowdfunds = () => {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [phase, setPhase] = useState(1)
  const [direction, setDirection] = useState(1)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)


  const [errors, setErrors] = useState({})
  const [images, setImages] = useState([])

  
    const [formData, setFormData] = useState({
    title: '',
    bio: '',
    goalAmount: '',
    endDate: '',
  })

  // ── Image handling ─────────────────────────────────────
  const handleImageAdd = (e) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      const reader = new FileReader()
      reader.onload = (ev) => {
        setImages(prev => [...prev, { src: ev.target.result, name: file.name }])
      }
      reader.readAsDataURL(file)
    })
    e.target.value = '' // reset so same file can be re-added
  }

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  // Default end date: 30 days from today
  const getDefaultEndDate = () => {
    if (!formData.endDate) {
      const d = new Date()
      d.setDate(d.getDate() + 30)
      setFormData(prev => ({ ...prev, endDate: d.toISOString().split('T')[0] }))
    }
  }


  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  // Auto-generate slug from title
  const generateSlug = (title) => slugify(title, { lower: true, strict: true, trim: true, replacement: '-' })

  // ── Format currency ──────────────────────────────────────
  const formatINR = (v) => {
    const n = Number(v)
    if (!n) return '₹0'
    return '₹' + n.toLocaleString('en-IN')
  }

  // ── Phase 1 Validation ───────────────────────────────────
  const validatePhase1 = () => {
    const errs = {}
    if (!formData.title.trim()) errs.title = 'Title is required'
    if (!formData.goalAmount || Number(formData.goalAmount) <= 0) errs.goalAmount = 'Enter a valid goal amount'
    if (!formData.endDate) errs.endDate = 'End date is required'
    else if (new Date(formData.endDate) <= new Date()) errs.endDate = 'Must be in the future'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  // ── Navigation ───────────────────────────────────────────
  const goTo = (target) => {
    if (isAnimating || target < 1 || target > 4) return
    if (target > phase && phase === 1 && !validatePhase1()) return
    setDirection(target > phase ? 1 : -1)
    setIsAnimating(true)
    setTimeout(() => {
      setPhase(target)
      setTimeout(() => setIsAnimating(false), 50)
    }, 300)
  }

  const next = () => goTo(phase + 1)
  const prev = () => goTo(phase - 1)

  // ── Publish ──────────────────────────────────────────────
  const handlePublish = async () => {
    setIsPublishing(true)
    try {
      const payload = {
        slug: generateSlug(formData.title),
        title: formData.title.trim(),
        bio: formData.bio.trim(),
        goalAmount: Number(formData.goalAmount),
        endDate: formData.endDate,
        images: images, // array of { src: dataURI, name } — API handles base64 extraction
      }

      const res = await fetch('/api/crowdfund', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        // Surface server-side validation / duplicate-slug errors
        setErrors(prev => ({ ...prev, publish: data.error || 'Something went wrong.' }))
        setIsPublishing(false)
        return
      }

      // Clear any prior publish errors and move to success phase
      setErrors(prev => ({ ...prev, publish: '' }))
      setIsPublishing(false)
      goTo(4)
    } catch (err) {
      console.error('Publish failed:', err)
      setErrors(prev => ({ ...prev, publish: 'Network error — please try again.' }))
      setIsPublishing(false)
    }
  }

  // ── Loading / Auth guard ─────────────────────────────────
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-amber-400/30 border-t-amber-400 rounded-full animate-spin" />
      </div>
    )
  }

  if (status === 'unauthenticated') return null

  const slug = generateSlug(formData.title || 'your-campaign')

  // ── Render ────────────────────────────────────────────────
  return (
    <div className="min-h-screen  flex flex-col items-center px-4 py-10 md:py-16">

      {/* ── Header ─────────────────────────────────────────── */}
      {phase !== 4 && (
      <div className="text-center mb-8 animate-fade-up">
        <span className="inline-block text-[0.8rem] font-semibold tracking-widest uppercase text-amber-400
                         bg-amber-400/12 border border-amber-400/25 px-4 py-1.5 rounded-full mb-4">
          🤝 New Campaign
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Create a Crowdfund
        </h1>
        <p className="text-white/40 mt-2 text-base">
          Logged in as <Link href={`/${session?.user?.name}`} className="text-amber-400 font-medium hover:brightness-150" target="_blank">@{session?.user?.name || session?.user?.email}</Link>
        </p>
      </div>
      )}

      {/* ── Phase Indicator ────────────────────────────────── */}
      {phase < 4 && (
        <div className="flex items-center gap-1 mb-10 animate-fade-up-delay-1">
          {PHASES.map((p, i) => (
            <React.Fragment key={p.id}>
              <button
                onClick={() => { if (p.id <= phase || (p.id === phase + 1)) goTo(p.id) }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer border
                  ${phase === p.id
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.12)]'
                    : phase > p.id
                      ? 'bg-white/5 border-white/10 text-white/60 hover:bg-white/8'
                      : 'bg-white/3 border-white/6 text-white/25 cursor-default'
                  }`}
              >
                <span className="text-base">{p.icon}</span>
                <span className="hidden sm:inline">{p.label}</span>
              </button>
              {i < PHASES.length - 1 && (
                <div className={`w-8 h-0.5 rounded-full transition-colors duration-500
                  ${phase > p.id ? 'bg-amber-500/50' : 'bg-white/8'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* ── Form Card (broader) ────────────────────────────── */}
      <div className="w-full max-w-3xl animate-fade-up-delay-2">
        <div
          className="transition-all duration-350 ease-out"
          style={{
            opacity: isAnimating ? 0 : 1,
            transform: isAnimating ? `translateX(${direction * 50}px)` : 'translateX(0)',
          }}
        >

          {/* ════════════════════════════════════════════════════
              PHASE 1 — Campaign Details (Inputs)
              ════════════════════════════════════════════════════ */}
          {phase === 1 && (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 backdrop-blur-sm
                            shadow-[0_8px_48px_rgba(0,0,0,0.5)] p-8 md:p-12">

              <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
                <span className="text-amber-400">01.</span> Campaign Details
              </h2>
              <p className="text-white/40 text-sm mb-10">Fill in the essentials for your fundraiser</p>

              {/* Title */}
              <div className="flex flex-col gap-1.5 mb-6">
                <label htmlFor="cf-title" className="text-xs font-semibold text-white/55 uppercase tracking-wide">
                  Campaign Title <span className="text-red-400">*</span>
                </label>
                <input
                  id="cf-title"
                  name="title"
                  type="text"
                  placeholder="e.g. Assam Flood Relief Fund"
                  value={formData.title}
                  onChange={handleChange}
                  className={`bg-white/5 border rounded-xl px-5 py-3.5 text-base text-white outline-none
                              placeholder:text-white/20 transition-all duration-250
                              focus:border-amber-500 focus:ring-3 focus:ring-amber-500/15 focus:bg-white/8
                              ${errors.title ? 'border-red-500/60' : 'border-white/10'}`}
                />
                {errors.title && <span className="text-red-400 text-xs">{errors.title}</span>}
              </div>

              {/* Bio */}
              <div className="flex flex-col gap-1.5 mb-6">
                <label htmlFor="cf-bio" className="text-xs font-semibold text-white/55 uppercase tracking-wide">
                  About / Description
                </label>
                <textarea
                  id="cf-bio"
                  name="bio"
                  rows={5}
                  placeholder="Describe your campaign — why it matters and how the funds will be used…"
                  value={formData.bio}
                  onChange={handleChange}
                  className="bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-base text-white outline-none
                             placeholder:text-white/20 resize-none transition-all duration-250
                             focus:border-amber-500 focus:ring-3 focus:ring-amber-500/15 focus:bg-white/8"
                />
                <span className="text-white/20 text-xs text-right">{formData.bio.length} characters</span>
              </div>

              {/* Goal Amount + End Date — side by side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Goal Amount */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cf-goal" className="text-xs font-semibold text-white/55 uppercase tracking-wide">
                    Goal Amount (₹) <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="cf-goal"
                    name="goalAmount"
                    type="number"
                    min="1"
                    placeholder="e.g. 500000"
                    value={formData.goalAmount}
                    onChange={handleChange}
                    className={`bg-white/5 border rounded-xl px-5 py-3.5 text-base text-white outline-none
                                placeholder:text-white/20 transition-all duration-250
                                focus:border-amber-500 focus:ring-3 focus:ring-amber-500/15 focus:bg-white/8
                                ${errors.goalAmount ? 'border-red-500/60' : 'border-white/10'}`}
                  />
                  {errors.goalAmount && <span className="text-red-400 text-xs">{errors.goalAmount}</span>}

                  {/* Quick-pick */}
                  <div className="flex gap-2 mt-1">
                    {[50000, 100000, 500000].map(amt => (
                      <button
                        key={amt} type="button"
                        className="flex-1 py-1.5 text-xs font-semibold text-white/50
                                   bg-white/4 border border-white/8 rounded-lg cursor-pointer
                                   transition-all duration-200
                                   hover:bg-amber-500/12 hover:border-amber-500/30 hover:text-amber-400 hover:-translate-y-0.5"
                        onClick={() => {
                          setFormData(prev => ({ ...prev, goalAmount: String(amt) }))
                          if (errors.goalAmount) setErrors(prev => ({ ...prev, goalAmount: '' }))
                        }}
                      >
                        {formatINR(amt)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* End Date */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cf-end" className="text-xs font-semibold text-white/55 uppercase tracking-wide">
                    End Date <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="cf-end"
                    name="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={handleChange}
                    className={`bg-white/5 border rounded-xl px-5 py-3.5 text-base text-white outline-none
                                transition-all duration-250 scheme-dark
                                focus:border-amber-500 focus:ring-3 focus:ring-amber-500/15 focus:bg-white/8
                                ${errors.endDate ? 'border-red-500/60' : 'border-white/10'}`}
                  />
                  {errors.endDate && <span className="text-red-400 text-xs">{errors.endDate}</span>}
                  {formData.endDate && !errors.endDate && (
                    <span className="text-white/25 text-xs">
                      {Math.ceil((new Date(formData.endDate) - new Date()) / (1000 * 60 * 60 * 24))} days from now
                    </span>
                  )}
                </div>
              </div>

              {/* Continue */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={next}
                  className="flex items-center gap-2 px-8 py-3 text-sm font-bold text-black
                             bg-linear-to-br from-amber-400 to-amber-600 border-none rounded-xl cursor-pointer
                             shadow-[0_4px_24px_rgba(245,158,11,0.25)]
                             transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(245,158,11,0.35)]"
                >
                  Preview Campaign →
                </button>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════
              PHASE 2 — Live Preview
              ════════════════════════════════════════════════════ */}
          {phase === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
                <span className="text-amber-400">02.</span> Campaign Preview
              </h2>
              <p className="text-white/40 text-sm mb-6">This is how your crowdfund page will look to donors</p>

              {/* Mini preview card mimicking the actual crowdfund page */}
              <div className="rounded-2xl border border-zinc-800 overflow-hidden shadow-[0_8px_48px_rgba(0,0,0,0.5)]">

                {/* Hero section preview */}
                <div className="relative h-72 bg-zinc-800 overflow-hidden">
                  {/* Simulated blurred bg */}
                  <div className="absolute inset-0 bg-linear-to-br from-zinc-700 to-zinc-900" />
                  <div className="absolute inset-0"
                       style={{ background: 'linear-gradient(to bottom, rgba(9,9,11,0.1) 0%, rgba(9,9,11,0.9) 85%, rgba(9,9,11,1) 100%)' }} />

                  <div className="relative z-10 h-full flex flex-col justify-end p-8">
                    <span className="inline-block w-fit text-[0.7rem] font-semibold tracking-widest uppercase text-amber-400
                                     bg-amber-400/12 border border-amber-400/25 px-3 py-1 rounded-full mb-2">
                      🤝 Crowdfund
                    </span>
                    <h3 className="text-3xl font-extrabold text-white leading-tight mb-3"
                        style={{ textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}>
                      {formData.title || 'Your Campaign Title'}
                    </h3>

                    {/* Progress bar */}
                    <div className="max-w-md">
                      <div className="h-2 rounded-full bg-white/12 overflow-hidden">
                        <div className="h-full w-0 rounded-full bg-linear-to-r from-amber-500 to-red-500" />
                      </div>
                      <div className="flex justify-between items-baseline mt-2">
                        <span className="text-sm font-bold text-amber-400">
                          ₹0 <span className="text-[0.65rem] text-white/40 uppercase">Raised</span>
                        </span>
                        <span className="text-sm font-bold text-red-500">
                          {formatINR(formData.goalAmount)} <span className="text-[0.65rem] uppercase">Goal</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* About + Images row */}
                <div className="bg-zinc-950 p-8 border-t border-zinc-800 flex flex-col md:flex-row gap-8">

                  {/* Left: About text */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2
                                   before:content-[''] before:inline-block before:w-1 before:h-5
                                   before:bg-linear-to-b before:from-amber-500 before:to-red-500 before:rounded-sm">
                      About This Campaign
                    </h4>
                    <p className="text-sm leading-relaxed text-white/50">
                      {formData.bio || <span className="italic text-white/25">No description provided yet…</span>}
                    </p>

                    {/* Meta info */}
                    <div className="flex gap-8 mt-6 pt-5 border-t border-zinc-800">
                      <div>
                        <div className="text-[0.65rem] font-semibold text-white/30 uppercase tracking-wide mb-1">Campaign by</div>
                        <div className="text-sm font-medium text-white/70">{session?.user?.name || 'You'}</div>
                      </div>
                      <div>
                        <div className="text-[0.65rem] font-semibold text-white/30 uppercase tracking-wide mb-1">Ends on</div>
                        <div className="text-sm font-medium text-white/70">
                          {formData.endDate
                            ? new Date(formData.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                            : '—'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Image gallery */}
                  <div className="w-full md:w-64 shrink-0">
                    <div className="text-[0.65rem] font-semibold text-white/30 uppercase tracking-wide mb-2">Campaign Images</div>
                    <div className="flex flex-wrap gap-2">
                      {/* Uploaded images */}
                      {images.map((img, i) => (
                        <div key={i} className="relative w-18 h-18 rounded-lg overflow-hidden border border-white/10 group">
                          <Image src={img.src} alt={img.name} className="w-full h-full object-cover" width={72} height={72} />
                          <button
                            onClick={() => removeImage(i)}
                            className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100
                                       transition-opacity duration-200 flex items-center justify-center cursor-pointer border-none">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5"
                                 strokeLinecap="round" strokeLinejoin="round">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          </button>
                        </div>
                      ))}

                      {/* Add image button */}
                      <label className="w-18 h-18 rounded-lg border-2 border-dashed border-white/15
                                        flex items-center justify-center cursor-pointer
                                        transition-all duration-200 hover:border-amber-500/40 hover:bg-amber-500/5">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                             strokeLinecap="round" strokeLinejoin="round" className="text-white/25">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleImageAdd}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {images.length === 0 && (
                      <p className="text-white/20 text-xs mt-2">Add photos for your campaign</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8">
                <button onClick={prev}
                  className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white/60
                             bg-white/5 border border-white/10 rounded-xl cursor-pointer
                             transition-all duration-200 hover:bg-white/8 hover:text-white/80">
                  ← Edit Details
                </button>
                <button onClick={next}
                  className="flex items-center gap-2 px-8 py-3 text-sm font-bold text-black
                             bg-linear-to-br from-amber-400 to-amber-600 border-none rounded-xl cursor-pointer
                             shadow-[0_4px_24px_rgba(245,158,11,0.25)]
                             transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(245,158,11,0.35)]">
                  Looks Good →
                </button>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════
              PHASE 3 — Final Publishing Confirmation
              ════════════════════════════════════════════════════ */}
          {phase === 3 && (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 backdrop-blur-sm
                            shadow-[0_8px_48px_rgba(0,0,0,0.5)] p-8 md:p-12 text-center">

              <div className="text-5xl mb-5">📋</div>

              <h2 className="text-2xl font-bold text-white mb-2">Ready to Publish?</h2>
              <p className="text-white/40 text-sm mb-8 max-w-md mx-auto">
                Once published, your campaign will be live at{' '}
                <span className="text-amber-400 font-medium">/c/{slug}</span>{' '}
                and anyone can contribute.
              </p>

              {/* Summary strip */}
              <div className="bg-white/4 border border-white/8 rounded-xl p-6 mb-8 text-left max-w-md mx-auto space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-white/40 uppercase">Title</span>
                  <span className="text-sm font-bold text-white">{formData.title}</span>
                </div>
                <div className="h-px bg-white/6" />
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-white/40 uppercase">Goal</span>
                  <span className="text-sm font-bold text-amber-400">{formatINR(formData.goalAmount)}</span>
                </div>
                <div className="h-px bg-white/6" />
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-white/40 uppercase">Ends</span>
                  <span className="text-sm font-bold text-white/70">
                    {new Date(formData.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <div className="h-px bg-white/6" />
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-white/40 uppercase">Owner</span>
                  <span className="text-sm font-bold text-white/70">{session?.user?.name || session?.user?.email}</span>
                </div>
              </div>

              {/* Terms notice */}
              <p className="text-white/25 text-xs mb-6 max-w-sm mx-auto">
                By publishing, you confirm that the campaign details are accurate and agree to the platform&apos;s terms.
              </p>

              {/* Actions */}
              <div className="flex items-center justify-center gap-4">
                <button onClick={prev}
                  className="px-6 py-2.5 text-sm font-semibold text-white/60
                             bg-white/5 border border-white/10 rounded-xl cursor-pointer
                             transition-all duration-200 hover:bg-white/8 hover:text-white/80">
                  ← Go Back
                </button>
                <button
                  onClick={handlePublish}
                  disabled={isPublishing}
                  className={`px-10 py-3 text-sm font-bold text-black border-none rounded-xl cursor-pointer
                              shadow-[0_4px_24px_rgba(245,158,11,0.3)]
                              transition-all duration-200 hover:not-disabled:-translate-y-0.5
                              hover:not-disabled:shadow-[0_8px_32px_rgba(245,158,11,0.4)]
                              bg-linear-to-br from-amber-400 to-amber-600
                              ${isPublishing ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {isPublishing ? (
                    <span className="flex items-center gap-2">
                      <span className="inline-block w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Publishing…
                    </span>
                  ) : (
                    '🚀 Publish Campaign'
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════
              PHASE 4 — It's Live! (Success + Animation)
              ════════════════════════════════════════════════════ */}
          {phase === 4 && (
            <div className="flex flex-col items-center justify-center  pb-10">

              {/* Pulsing live ring */}
              <div className="relative w-40 h-40 mb-10">
                {/* Outer rings — pulsing */}
                <div className="absolute inset-0 rounded-full border-2 border-amber-400/20 animate-[livePulse1_2.4s_ease-out_infinite]" />
                <div className="absolute inset-3 rounded-full border-2 border-amber-400/15 animate-[livePulse2_2.4s_ease-out_infinite_0.4s]" />
                <div className="absolute inset-6 rounded-full border-2 border-amber-400/10 animate-[livePulse3_2.4s_ease-out_infinite_0.8s]" />

                {/* Center circle */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-linear-to-br from-amber-400 to-amber-600
                                  shadow-[0_0_40px_rgba(245,158,11,0.4)] flex items-center justify-center">
                    {/* Checkmark SVG */}
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3"
                         strokeLinecap="round" strokeLinejoin="round"
                         className="animate-[drawCheck_0.6s_ease-out_0.5s_both]">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="text-center animate-fade-up">
                <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full
                                bg-green-500/10 border border-green-500/25">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-blink" />
                  <span className="text-xs font-semibold text-green-400 uppercase tracking-widest">Live Now</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
                  Your Campaign is Live!
                </h2>
                <p className="text-white/45 text-base mb-2 max-w-md mx-auto">
                  <span className="text-amber-400 font-semibold">&ldquo;{formData.title}&rdquo;</span>{' '}
                  is now accepting contributions.
                </p>
                <p className="text-white/30 text-sm mb-10">
                  Share the link to start raising funds
                </p>

                {/* Campaign URL box */}
                <div className="flex items-center gap-3 bg-white/4 border border-white/10 rounded-xl px-5 py-3 max-w-md mx-auto mb-8">
                  <span className="text-white/50 text-sm flex-1 text-left truncate">
                    {typeof window !== 'undefined' ? window.location.origin : ''}/c/{slug}
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`${typeof window !== 'undefined' ? window.location.origin : ''}/c/${slug}`)
                    }}
                    className="px-4 py-1.5 text-xs font-semibold text-amber-400 bg-amber-400/10 border border-amber-400/25
                               rounded-lg cursor-pointer transition-all duration-200
                               hover:bg-amber-400/20 hover:border-amber-400/40"
                  >
                    Copy Link
                  </button>
                </div>

                {/* Action buttons */}
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => router.push(`/c/${slug}`)}
                    className="px-8 py-3 text-sm font-bold text-black no-underline
                               bg-linear-to-br from-amber-400 to-amber-600 rounded-xl
                               shadow-[0_4px_24px_rgba(245,158,11,0.3)]
                               transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(245,158,11,0.4)] cursor-pointer"
                  >
                    View Campaign →
                  </button>
                  <button
                    onClick={() => router.push('/')}
                    className="px-6 py-3 text-sm font-semibold text-white/60
                               bg-white/5 border border-white/10 rounded-xl cursor-pointer
                               transition-all duration-200 hover:bg-white/8 hover:text-white/80"
                  >
                    Go Home
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Phase counter (hidden on phase 4) */}
        {phase < 4 && (
          <div className="text-center mt-5 text-xs text-white/20 font-medium">
            Step {phase} of 3
          </div>
        )}
      </div>
    </div>
  )
}

export default CreateCrowdfunds
