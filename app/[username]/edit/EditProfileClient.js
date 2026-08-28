"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export default function EditProfileClient({ user, currentUsername }) {
  const router = useRouter();
  const { update } = useSession();

  const [form, setForm] = useState({
    username: user.username,
    name: user.name,
    bio: user.bio,
    instagram: user.instagram,
    youtube: user.youtube,
  });
  const [uploads, setUploads] = useState({ pfp: null, coverpic: null });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (key) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, [key]: "Please choose an image file." }));
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setErrors((prev) => ({ ...prev, [key]: "Image must be under 2MB." }));
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUri = ev.target.result;
      setUploads((prev) => ({ ...prev, [key]: dataUri }));
      setErrors((prev) => ({ ...prev, [key]: "" }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");

    const payload = {
      username: form.username.trim(),
      name: form.name.trim(),
      bio: form.bio.trim(),
      instagram: form.instagram.trim(),
      youtube: form.youtube.trim(),
    };

    if (uploads.pfp) payload.pfp = { dataUri: uploads.pfp };
    if (uploads.coverpic) payload.coverpic = { dataUri: uploads.coverpic };

    try {
      const res = await fetch(`/api/users/${currentUsername}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setFormError(data.error || "Something went wrong.");
        setSaving(false);
        return;
      }

      const changedUsername =
        payload.username && payload.username !== currentUsername;

      if (changedUsername) {
        try {
          await update({ user: { name: payload.username } });
        } finally {
          router.replace(`/${payload.username}`);
          router.refresh();
        }
      } else {
        router.replace(`/${currentUsername}`);
        router.refresh();
      }
    } catch (err) {
      setFormError("Network error — please try again.");
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12">
      <Link
        href={`/${currentUsername}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to @{currentUsername}
      </Link>

      <h1 className="text-3xl font-bold text-white">Edit Profile</h1>
      <p className="mt-1 text-sm text-zinc-500">Update your public profile information.</p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-8"
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="edit-username">Username</Label>
          <Input
            id="edit-username"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="h-11 rounded-xl border-zinc-800 bg-zinc-950/60 px-4 text-white"
          />
          {errors.username ? (
            <span className="text-xs text-red-400">{errors.username}</span>
          ) : (
            <span className="text-xs text-zinc-600">Changing your username changes your profile URL.</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="edit-name">Display Name</Label>
          <Input
            id="edit-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="h-11 rounded-xl border-zinc-800 bg-zinc-950/60 px-4 text-white"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="edit-bio">Bio</Label>
          <Textarea
            id="edit-bio"
            name="bio"
            rows={4}
            value={form.bio}
            onChange={handleChange}
            className="min-h-24 rounded-xl border-zinc-800 bg-zinc-950/60 px-4 py-3 text-white"
          />
          {errors.bio && <span className="text-xs text-red-400">{errors.bio}</span>}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="edit-insta">Instagram</Label>
            <Input
              id="edit-insta"
              name="instagram"
              value={form.instagram}
              onChange={handleChange}
              placeholder="https://instagram.com/username"
              className="h-11 rounded-xl border-zinc-800 bg-zinc-950/60 px-4 text-white"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="edit-yt">YouTube</Label>
            <Input
              id="edit-yt"
              name="youtube"
              value={form.youtube}
              onChange={handleChange}
              placeholder="https://youtube.com/@username"
              className="h-11 rounded-xl border-zinc-800 bg-zinc-950/60 px-4 text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="edit-pfp">Profile Picture</Label>
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-800">
                <Image
                  src={uploads.pfp || `/api/users/${currentUsername}/avatar`}
                  alt="Profile picture preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <label className="cursor-pointer" htmlFor="edit-pfp">
                <span className="inline-flex h-9 items-center rounded-lg border border-zinc-700 bg-zinc-800 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-700">
                  Choose image
                </span>
              </label>
              <input
                id="edit-pfp"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange("pfp")}
              />
            </div>
            {errors.pfp && <span className="text-xs text-red-400">{errors.pfp}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="edit-cover">Cover Picture</Label>
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-zinc-700 bg-zinc-800">
                <Image
                  src={uploads.coverpic || `/api/users/${currentUsername}/coverpic`}
                  alt="Cover picture preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <label className="cursor-pointer" htmlFor="edit-cover">
                <span className="inline-flex h-9 items-center rounded-lg border border-zinc-700 bg-zinc-800 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-700">
                  Choose image
                </span>
              </label>
              <input
                id="edit-cover"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange("coverpic")}
              />
            </div>
            {errors.coverpic && <span className="text-xs text-red-400">{errors.coverpic}</span>}
          </div>
        </div>

        {formError && (
          <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-400">
            {formError}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            className="text-zinc-400 hover:text-white"
            onClick={() => router.push(`/${currentUsername}`)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={saving}
            className="h-11 gap-2 rounded-xl bg-amber-500 px-6 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
            {saving ? "Saving…" : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}