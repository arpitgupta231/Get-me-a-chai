"use client"
import React, { useState } from 'react'
import { createPortal } from 'react-dom'

const ImageDrawer = ({ images = [] }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  console.log('ImageDrawer images:', images) // Debug log

  if (!images || images.length === 0) return null

  const openLightbox = (i) => setLightboxIndex(i)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage = () => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))
  const nextImage = () => setLightboxIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))

  return (
    <>
      {/* ── Image Grid ──────────────────────────────────────── */}
      <div className="w-full md:w-72 shrink-0">
        <div className="text-[0.65rem] font-semibold text-white/30 uppercase tracking-wide mb-3">
          Campaign Images
          <span className="ml-2 text-white/15 normal-case">({images.length})</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() =>{ openLightbox(i)
                console.log(`Image ${i + 1} clicked:`, img)
              }}
              className="relative w-20 h-20 rounded-lg overflow-hidden border border-white/10 group
                         cursor-pointer bg-transparent p-0 transition-all duration-200
                         hover:border-amber-500/40 hover:shadow-[0_0_12px_rgba(245,158,11,0.15)]
                         focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            >
              <img
                src={img.src}
                alt={`Campaign image ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              {/* Hover overlay with zoom icon */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100
                              transition-opacity duration-200 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Lightbox Modal (portaled to body) ─────────────── */}
      {lightboxIndex !== null && createPortal(
        // Parent — pure backdrop, click to close
        <div className="fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Child — black rounded panel */}
          <div
            className="relative w-[70vw] h-[75vh] bg-black rounded-2xl border border-white/10
                       shadow-[0_16px_80px_rgba(0,0,0,0.8)] flex items-center justify-center p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-zinc-800 border border-white/15
                         flex items-center justify-center cursor-pointer
                         transition-all duration-200 hover:bg-zinc-700 hover:border-white/25 z-20"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Prev button */}
            {images.length > 1 && (
              <button
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full
                           bg-white/8 border border-white/12
                           flex items-center justify-center cursor-pointer
                           transition-all duration-200 hover:bg-white/20 hover:border-white/25 z-20"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            )}

            {/* Image */}
            <img
              src={images[lightboxIndex].src}
              alt={`Campaign image ${lightboxIndex + 1}`}
              className="max-w-[90%] max-h-[90%] object-contain rounded-lg"
            />

            {/* Next button */}
            {images.length > 1 && (
              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full
                           bg-white/8 border border-white/12
                           flex items-center justify-center cursor-pointer
                           transition-all duration-200 hover:bg-white/20 hover:border-white/25 z-20"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            )}

            {/* Counter */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-semibold text-white/50
                            bg-white/8 border border-white/10 px-3 py-1 rounded-full">
              {lightboxIndex + 1} / {images.length}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}

export default ImageDrawer
