"use client";
import React from "react";
import { createPortal } from "react-dom";

const ProfileImageLightbox = ({ image, onClose }) => {
  if (!image) return null;

  const closeLightbox = () => onClose && onClose();

  return createPortal(
    <div
      className="fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center"
      onClick={closeLightbox}
    >
      <div
        className="relative w-[70vw] h-[75vh] bg-black rounded-2xl border border-white/10
                   shadow-[0_16px_80px_rgba(0,0,0,0.8)] flex items-center justify-center p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeLightbox}
          className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-zinc-800 border border-white/15
                     flex items-center justify-center cursor-pointer
                     transition-all duration-200 hover:bg-zinc-700 hover:border-white/25 z-20"
          aria-label="Close"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <img
          src={image.src}
          alt={image.alt || "Profile image"}
          className="max-w-[90%] max-h-[90%] object-contain rounded-lg"
        />
      </div>
    </div>,
    document.body
  );
};

export default ProfileImageLightbox;
