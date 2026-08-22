"use client";

import { useState } from "react";
import { FaApple, FaGithub, FaGoogle } from "react-icons/fa";
import {
  FiChevronDown,
  FiEye,
  FiEyeOff,
  FiMail,
  FiX,
} from "react-icons/fi";

export function FrostedAuthCard({
  isLoading = false,
  errorMessage = "",
  email: controlledEmail,
  setEmail,
  password: controlledPassword,
  setPassword,
  rememberMe: controlledRememberMe,
  setRememberMe,
  onSignIn = () => {},
  onSignUp = () => {},
  onSocialLogin = () => {},
  onForgotPassword = () => {},
  onClose = () => {},
  initialTab = "signup",
  showSignUp = true,
  showCredentials = true,
  socialProviders = ["github", "google", "apple"],
}) {
  const [activeTab, setActiveTab] = useState(showSignUp ? initialTab : "signin");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [localEmail, setLocalEmail] = useState("");
  const [localPassword, setLocalPassword] = useState("");
  const [localRememberMe, setLocalRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const email = controlledEmail ?? localEmail;
  const password = controlledPassword ?? localPassword;
  const rememberMe = controlledRememberMe ?? localRememberMe;

  const updateEmail = setEmail ?? setLocalEmail;
  const updatePassword = setPassword ?? setLocalPassword;
  const updateRememberMe = setRememberMe ?? setLocalRememberMe;

  function handleSubmit(event) {
    event.preventDefault();

    const formData = {
      firstName,
      lastName,
      phoneNumber,
      email,
      password,
      rememberMe,
    };

    if (activeTab === "signup") {
      onSignUp(event, formData);
    } else {
      onSignIn(event, formData);
    }
  }

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] w-full items-center justify-center overflow-hidden px-4 py-8 sm:py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(251,191,36,0.32),transparent_30%),radial-gradient(circle_at_82%_86%,rgba(245,158,11,0.24),transparent_32%),radial-gradient(circle_at_52%_48%,rgba(255,255,255,0.08),transparent_22%),linear-gradient(135deg,#111827,#09090b_48%,#18181b)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:32px_32px] opacity-30" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative flex h-fit w-full max-w-md flex-col overflow-hidden rounded-[28px] border border-white/18 bg-zinc-950/55 p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl backdrop-saturate-150 before:pointer-events-none before:absolute before:inset-px before:rounded-[27px] before:border before:border-white/8 before:bg-[linear-gradient(135deg,rgba(255,255,255,0.12),transparent_34%,rgba(255,255,255,0.04))] before:content-[''] sm:p-7">

        <div className="relative z-10 mb-4 pr-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-amber-300">
            Get Me A Chai
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">
            {activeTab === "signup" ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 text-sm text-white/60">
            {activeTab === "signup"
              ? "Join the community and support creators."
              : "Sign in to continue to your dashboard."}
          </p>
        </div>

        {showSignUp && (
          <div className="relative z-10 mb-4 grid grid-cols-2 rounded-xl border border-white/12 bg-black/20 p-1 shadow-inner shadow-white/5">
            {["signup", "signin"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  activeTab === tab
                    ? "bg-white/90 text-zinc-950 shadow"
                    : "text-white/65 hover:bg-white/8 hover:text-white"
                }`}
              >
                {tab === "signup" ? "Sign up" : "Sign in"}
              </button>
            ))}
          </div>
        )}

        {showCredentials && (
          <form onSubmit={handleSubmit} className="relative z-10 space-y-2">
          {activeTab === "signup" && (
            <div className="grid grid-cols-2 gap-2">
              <input
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="First name"
                autoComplete="given-name"
                className="rounded-xl border border-white/12 bg-black/20 px-3 py-2.5 text-sm text-white shadow-inner shadow-white/5 outline-none placeholder:text-white/45 transition focus:border-amber-300/70 focus:bg-white/12 focus:ring-2 focus:ring-amber-300/20"
              />
              <input
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                placeholder="Last name"
                autoComplete="family-name"
                className="rounded-xl border border-white/12 bg-black/20 px-3 py-2.5 text-sm text-white shadow-inner shadow-white/5 outline-none placeholder:text-white/45 transition focus:border-amber-300/70 focus:bg-white/12 focus:ring-2 focus:ring-amber-300/20"
              />
            </div>
          )}

          <div className="group relative">
            <FiMail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/45 transition group-focus-within:text-amber-300" />
            <input
              type="email"
              value={email}
              onChange={(event) => updateEmail(event.target.value)}
              placeholder="Email address"
              autoComplete="email"
              required
              className="w-full rounded-xl border border-white/12 bg-black/20 px-3 py-2.5 pl-10 text-sm text-white shadow-inner shadow-white/5 outline-none placeholder:text-white/45 transition focus:border-amber-300/70 focus:bg-white/12 focus:ring-2 focus:ring-amber-300/20"
            />
          </div>

          

          <div className="group relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => updatePassword(event.target.value)}
              placeholder="Password"
              autoComplete={activeTab === "signup" ? "new-password" : "current-password"}
              required
              className="w-full rounded-xl border border-white/12 bg-black/20 px-3 py-2.5 pr-11 text-sm text-white shadow-inner shadow-white/5 outline-none placeholder:text-white/45 transition focus:border-amber-300/70 focus:bg-white/12 focus:ring-2 focus:ring-amber-300/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/45 transition hover:text-white group-focus-within:text-amber-300"
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          {activeTab === "signin" && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-white/65">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => updateRememberMe(event.target.checked)}
                  className="size-4 accent-amber-400"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-amber-300 hover:text-amber-200"
              >
                Forgot password?
              </button>
            </div>
          )}

          {errorMessage && (
            <p className="rounded-xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-amber-400 px-4 py-2.5 font-semibold text-zinc-950 shadow-lg shadow-amber-950/25 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Please wait..." : activeTab === "signup" ? "Create account" : "Sign in"}
          </button>
          </form>
        )}

        {socialProviders.length > 0 && (
          <div className="relative z-10">
            <div className="my-3 flex items-center gap-3 text-xs text-white/40">
              <span className="h-px flex-1 bg-white/10" />
              or continue with
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className={`grid gap-2 ${socialProviders.length === 1 ? "grid-cols-1" : socialProviders.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
              {socialProviders.map((provider) => {
            const Icon = { github: FaGithub, google: FaGoogle, apple: FaApple }[provider];

            if (!Icon) return null;

            return (
              <button
                key={provider}
                type="button"
                onClick={() => onSocialLogin(provider)}
                aria-label={`Continue with ${provider}`}
                className="flex h-11 items-center justify-center rounded-xl border border-white/12 bg-black/20 text-white/80 shadow-inner shadow-white/5 transition hover:bg-white/12 hover:text-white"
              >
                <Icon size={18} />
              </button>
            );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default FrostedAuthCard;
