"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import MembershipPopup from "./MembershipPopup";
import ProfileImageLightbox from "@/components/ProfileImageLightbox";
import { useRouter } from "next/navigation";

function formatINR(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString("en-IN")}`;
}

function formatDate(date) {
  if (!date) return "No end date";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ProfileClient({ user, campaigns, membership, isOwner }) {
  const [activeTab, setActiveTab] = useState("home");
  const [showMemberships, setShowMemberships] = useState(false);
  const displayName = user.name || user.username;
  const bio = user.bio || "This creator has not added a bio yet.";
  const activeCampaigns = campaigns.filter((campaign) => campaign.isLive).length;
  const hasTiers = (membership?.tiers || []).length > 0;
  const router = useRouter();

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const openImage = (image) => {
    setLightboxImage(image);
    setLightboxOpen(true);
  };
  

  return (
    <>
      <button
        type="button"
        onClick={() => openImage({ src: `/api/users/${user.username}/coverpic`, alt: `${displayName} cover image` })}
        className="relative block h-80 w-full overflow-hidden cursor-zoom-in group"
        aria-label="View cover image"
      >
        <Image
          src={`/api/users/${user.username}/coverpic`}
          alt={`${displayName} cover image`}
          fill
          priority
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-zinc-950/70" />
      </button>

      <div className="relative z-10 mt-14 flex w-full flex-col gap-6 px-6 pb-3 pt-10 md:flex-row md:items-start md:justify-between md:px-25">
        <button
          type="button"
          onClick={() => openImage({ src: `/api/users/${user.username}/avatar`, alt: `${displayName} profile picture` })}
          className="absolute -top-28 left-6 z-20 h-[120px] w-[120px] cursor-zoom-in rounded-3xl border border-zinc-600 bg-zinc-900 object-cover shadow-2xl md:left-25"
          aria-label="View profile picture"
        >
          <Image
            src={`/api/users/${user.username}/avatar`}
            alt={`${displayName} profile picture`}
            width={120}
            height={120}
            className="h-full w-full rounded-3xl object-cover"
            unoptimized
          />
        </button>
        <div className="pt-3">
          <h1 className="text-xl font-bold text-zinc-400">@{user.username}</h1>
          <h2 className="mt-1 text-2xl font-bold">{displayName}</h2>
          <p className="mt-1 max-w-2xl text-sm text-zinc-400">{bio}</p>
          <p className="mt-2 font-semibold text-zinc-500">
            {campaigns.length} {campaigns.length === 1 ? "Campaign" : "Campaigns"} · {activeCampaigns} Live
          </p>

          {(user.instagram || user.youtube) && (
            <div className="mt-2 flex w-fit gap-2">
              {user.instagram && (
                <Link
                  href={user.instagram}
                  className="rounded-full p-2 hover:bg-zinc-800"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${displayName} on Instagram`}
                >
                  <FaInstagram size={25} />
                </Link>
              )}
              {user.youtube && (
                <Link
                  href={user.youtube}
                  className="rounded-full p-2 hover:bg-zinc-800"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${displayName} on YouTube`}
                >
                  <FaYoutube size={25} />
                </Link>
              )}
            </div>
          )}
        </div>

        <div className="flex w-fit flex-wrap gap-4">
          {isOwner && (
            
            <button
              type="button"
              className="bg-linear-to-tr from-amber-500 to-amber-700 text-zinc-900 font-bold rounded-full px-8 py-3.5 text-lg hover:brightness-130 transition-all duration-300 cursor-pointer shadow-lg shadow-amber-400/20"
              onClick={() => router.push(`/${user.username}/edit`)}
            >
              Edit Profile
            </button>
          )}
          {(hasTiers || isOwner) && (
            <button
              type="button"
              onClick={() => setShowMemberships(true)}
              className="cursor-pointer rounded-full border border-zinc-700 bg-zinc-800 px-5 py-3 font-bold text-white transition-all duration-300 hover:bg-zinc-700"
            >
              View Memberships
            </button>
          )}
          {!isOwner && !hasTiers && (
            <button
              type="button"
              className="cursor-pointer rounded-full bg-linear-to-r from-white to-zinc-400 px-5 py-3 font-bold text-black shadow-lg shadow-white/20 transition-all duration-300 hover:brightness-110"
            >
              Join for Free
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 h-px bg-linear-to-r from-black via-zinc-500 to-black shadow-[0_4px_12px_0_rgba(0,0,0,0.5)]" />

      <section className="container mx-auto px-6 py-8 md:px-25">
        <div className="mx-auto flex w-fit gap-1 rounded-full border border-zinc-800 bg-zinc-900 p-1.5">
          {["home", "about"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`cursor-pointer rounded-full px-10 py-2.5 text-base font-semibold capitalize transition-all duration-200 ${
                activeTab === tab
                  ? "bg-white text-black shadow-md"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="my-3 h-px bg-linear-to-r from-transparent via-zinc-700 to-transparent" />

        <div className="container mx-auto mt-8 flex min-h-[50vh] w-full flex-col justify-center md:w-[80%] md:px-16">
          {activeTab === "home" && (
            <div className="flex w-full flex-col gap-4">
              {campaigns.length > 0 ? (
                campaigns.map((campaign) => (
                  <Link
                    key={campaign.slug}
                    href={`/c/${campaign.slug}`}
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-amber-400/30 hover:bg-zinc-900"
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div>
                        <div className="mb-2 flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${campaign.isLive ? "bg-green-500" : "bg-zinc-600"}`} />
                          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                            {campaign.isLive ? "Live" : "Ended"}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-white">{campaign.title}</h3>
                        <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                          {campaign.bio || "No campaign description added."}
                        </p>
                      </div>
                      <div className="min-w-40 text-left md:text-right">
                        <p className="text-sm font-semibold text-amber-400">
                          {formatINR(campaign.raisedAmount)} raised
                        </p>
                        <p className="text-xs text-zinc-500">
                          Goal {formatINR(campaign.goalAmount)}
                        </p>
                        <p className="mt-1 text-xs text-zinc-600">
                          Ends {formatDate(campaign.endDate)}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <h2 className="text-center text-lg font-semibold text-zinc-500">
                  No campaigns yet
                </h2>
              )}
            </div>
          )}

          {activeTab === "about" && (
            <div className="space-y-8">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
                <h3 className="mb-3 text-lg font-bold">About @{user.username}</h3>
                <p className="leading-relaxed text-zinc-400">{bio}</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <h3 className="mb-4 text-lg font-bold">Profile Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Email</span>
                    <span className="text-zinc-300">{user.email}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Member since</span>
                    <span className="text-zinc-300">{formatDate(user.createdAt)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Provider</span>
                    <span className="capitalize text-zinc-300">{user.provider || "credentials"}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {showMemberships && (
        <MembershipPopup
          isOpen={showMemberships}
          onClose={() => setShowMemberships(false)}
          user={user}
          membership={membership}
          isOwner={isOwner}
        />
      )}

      {lightboxOpen && lightboxImage && (
        <ProfileImageLightbox
          image={lightboxImage}
          username={user.username}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
