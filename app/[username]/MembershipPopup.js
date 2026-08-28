"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Crown, Loader2, Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

function formatINR(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString("en-IN")}`;
}

export default function MembershipPopup({
  isOpen,
  onClose,
  user,
  membership,
  isOwner,
}) {
  const router = useRouter();
  const [manage, setManage] = useState(false);
  const [draft, setDraft] = useState({ title: "", description: "", tiers: [] });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tiers = membership?.tiers?.filter((t) => t.isActive) || [];

  const openManage = () => {
    setError("");
    setDraft({
      title: membership?.title || "Membership",
      description: membership?.description || "",
      tiers: (membership?.tiers || []).map((tier, index) => ({
        id: tier.id || index,
        name: tier.name,
        price: tier.price,
        description: tier.description || "",
        benefits: (tier.benefits || []).join("\n"),
      })),
    });
    setManage(true);
  };

  const updateTier = (index, field, value) => {
    setDraft((prev) => ({
      ...prev,
      tiers: prev.tiers.map((tier, i) => (i === index ? { ...tier, [field]: value } : tier)),
    }));
  };

  const addTier = () => {
    setDraft((prev) => ({
      ...prev,
      tiers: [...prev.tiers, { id: `new-${prev.tiers.length}`, name: "", price: "", description: "", benefits: "" }],
    }));
  };

  const removeTier = (index) => {
    setDraft((prev) => ({ ...prev, tiers: prev.tiers.filter((_, i) => i !== index) }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");

    const payload = {
      title: draft.title,
      description: draft.description,
      tiers: draft.tiers.map((tier) => ({
        name: tier.name,
        price: tier.price,
        description: tier.description,
        benefits: tier.benefits.split("\n").map((b) => b.trim()).filter(Boolean),
      })),
    };

    try {
      const res = await fetch("/api/membership", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setSaving(false);
        return;
      }

      setManage(false);
      setSaving(false);
      router.refresh();
    } catch (err) {
      setError("Network error — please try again.");
      setSaving(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div className="flex items-center gap-2">
            <Crown size={18} className="text-amber-400" />
            <h2 className="text-lg font-bold text-white">
              {manage ? "Manage Membership" : (membership?.title || "Memberships")}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {manage ? (
            <div className="space-y-6">
              <div className="flex flex-col gap-3">
                <Label htmlFor="memb-title">Membership Title</Label>
                <Input
                  id="memb-title"
                  value={draft.title}
                  onChange={(e) => setDraft((prev) => ({ ...prev, title: e.target.value }))}
                  className="h-10 rounded-xl border-zinc-800 bg-zinc-900/60 px-4 text-white"
                />
              </div>

              <div className="flex flex-col gap-3">
                <Label htmlFor="memb-desc">Description</Label>
                <Textarea
                  id="memb-desc"
                  rows={3}
                  value={draft.description}
                  onChange={(e) => setDraft((prev) => ({ ...prev, description: e.target.value }))}
                  className="min-h-20 rounded-xl border-zinc-800 bg-zinc-900/60 px-4 py-3 text-white"
                />
              </div>

              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">Tiers</p>
                {draft.tiers.map((tier, index) => (
                  <div key={tier.id} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm font-semibold text-zinc-400">Tier {index + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeTier(index)}
                        className="flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs text-red-400 transition-colors hover:bg-red-500/10"
                      >
                        <Trash2 size={13} />
                        Remove
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="flex flex-col gap-2.5">
                        <Label htmlFor={`tier-name-${index}`}>Name</Label>
                        <Input
                          id={`tier-name-${index}`}
                          value={tier.name}
                          onChange={(e) => updateTier(index, "name", e.target.value)}
                          placeholder="e.g. Chai Lover"
                          className="h-10 rounded-xl border-zinc-800 bg-zinc-950/60 px-4 text-white"
                        />
                      </div>
                      <div className="flex flex-col gap-2.5">
                        <Label htmlFor={`tier-price-${index}`}>Price (Rs / month)</Label>
                        <Input
                          id={`tier-price-${index}`}
                          type="number"
                          min="1"
                          value={tier.price}
                          onChange={(e) => updateTier(index, "price", e.target.value)}
                          placeholder="e.g. 100"
                          className="h-10 rounded-xl border-zinc-800 bg-zinc-950/60 px-4 text-white"
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2.5">
                      <Label htmlFor={`tier-desc-${index}`}>Short description</Label>
                      <Input
                        id={`tier-desc-${index}`}
                        value={tier.description}
                        onChange={(e) => updateTier(index, "description", e.target.value)}
                        className="h-10 rounded-xl border-zinc-800 bg-zinc-950/60 px-4 text-white"
                      />
                    </div>

                    <div className="mt-3 flex flex-col gap-2.5">
                      <Label htmlFor={`tier-benefits-${index}`}>Benefits (one per line)</Label>
                      <Textarea
                        id={`tier-benefits-${index}`}
                        rows={4}
                        value={tier.benefits}
                        onChange={(e) => updateTier(index, "benefits", e.target.value)}
                        placeholder={"Monthly shoutout\nExclusive posts\n1:1 video call"}
                        className="min-h-20 rounded-xl border-zinc-800 bg-zinc-950/60 px-4 py-3 text-white"
                      />
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addTier}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-700 py-3 text-sm font-medium text-zinc-400 transition-colors hover:border-amber-400/40 hover:text-amber-400"
                >
                  <Plus size={15} />
                  Add tier
                </button>
              </div>

              {error && (
                <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-400">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 border-t border-zinc-800 pt-4">
                <Button
                  type="button"
                  variant="ghost"
                  className="text-zinc-400 hover:text-white"
                  onClick={() => setManage(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="h-10 gap-2 rounded-xl bg-amber-500 px-5 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
                >
                  {saving ? <Loader2 size={15} className="animate-spin" /> : null}
                  {saving ? "Saving…" : "Save Membership"}
                </Button>
              </div>
            </div>
          ) : (
            <>
              {membership?.description && (
                <p className="mb-5 text-sm text-zinc-400">{membership.description}</p>
              )}

              {tiers.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                  <Crown size={32} className="text-zinc-600" />
                  <p className="text-sm text-zinc-400">
                    @{user.username} hasn&apos;t set up any memberships yet.
                  </p>
                  {isOwner && (
                    <Button
                      type="button"
                      onClick={openManage}
                      className="mt-2 h-10 rounded-xl bg-amber-500 px-5 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
                    >
                      Set up your tiers
                    </Button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {tiers.map((tier) => (
                    <div
                      key={tier.id}
                      className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5"
                    >
                      <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                      {tier.price !== 0 && (
                        <p className="mt-1 text-sm font-semibold text-amber-400">
                          {formatINR(tier.price)}/ month
                        </p>
                      )}
                      {tier.price === 0 && (
                        <p className="mt-1 text-base font-semibold text-amber-500 brightness-150">
                          Free
                        </p>
                      )}
                      {tier.description && (
                        <p className="mt-2 text-sm text-zinc-400">{tier.description}</p>
                      )}
                      <ul className="mt-3 flex-1 list-disc space-y-1.5 pl-4 text-sm text-zinc-300">
                        {tier.benefits.map((benefit, i) => (
                          <li key={i}>{benefit}</li>
                        ))}
                      </ul>
                      <span
                        title="Membership signup is coming soon"
                        className="mt-4 w-fit cursor-not-allowed rounded-full border border-zinc-700 bg-zinc-800 px-5 py-1.5 text-sm font-medium text-zinc-500"
                      >
                        {Number(tier.price) === 0 ? "Join for Free" : "Join"}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {tiers.length > 0 && isOwner && (
                <div className="mt-6 flex justify-end border-t border-zinc-800 pt-4">
                  <Button
                    type="button"
                    onClick={openManage}
                    className="h-10 rounded-xl border border-zinc-700 bg-zinc-800 px-5 text-sm font-semibold text-white hover:bg-zinc-700"
                  >
                    Manage tiers
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}