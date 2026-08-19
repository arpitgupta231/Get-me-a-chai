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
    <section className="relative flex min-h-[calc(100vh-8rem)] w-full items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.28),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(251,191,36,0.22),transparent_30%),linear-gradient(135deg,#111827,#09090b_48%,#18181b)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:32px_32px] opacity-35" />

      <div className="relative w-full max-w-md rounded-[28px] border border-white/15 bg-black/40 p-7 text-white shadow-2xl backdrop-blur-xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication form"
          className="absolute right-5 top-5 rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
        >
          <FiX size={20} />
        </button>

        <div className="mb-7 pr-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-teal-300">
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
          <div className="mb-6 grid grid-cols-2 rounded-xl border border-white/10 bg-white/5 p-1">
            {["signup", "signin"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  activeTab === tab
                    ? "bg-white text-zinc-900 shadow"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {tab === "signup" ? "Sign up" : "Sign in"}
              </button>
            ))}
          </div>
        )}

        {showCredentials && (
          <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === "signup" && (
            <div className="grid grid-cols-2 gap-3">
              <input
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="First name"
                autoComplete="given-name"
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-teal-300/70 focus:ring-2 focus:ring-teal-300/20"
              />
              <input
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                placeholder="Last name"
                autoComplete="family-name"
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-teal-300/70 focus:ring-2 focus:ring-teal-300/20"
              />
            </div>
          )}

          <div className="group relative">
            <FiMail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-black transition group-focus-within:text-teal-300" />
            <input
              type="email"
              value={email}
              onChange={(event) => updateEmail(event.target.value)}
              placeholder="Email address"
              autoComplete="email"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-teal-300/70 focus:ring-2 focus:ring-teal-300/20 pl-10"
            />
          </div>

          {activeTab === "signup" && (
            <div className="group relative">
              <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black transition group-focus-within:text-teal-300" />
              <input
                type="tel"
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.target.value)}
                placeholder="Phone number"
                autoComplete="tel"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-teal-300/70 focus:ring-2 focus:ring-teal-300/20"
              />
            </div>
          )}

          <div className="group relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => updatePassword(event.target.value)}
              placeholder="Password"
              autoComplete={activeTab === "signup" ? "new-password" : "current-password"}
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-teal-300/70 focus:ring-2 focus:ring-teal-300/20 pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-black transition hover:text-white group-focus-within:text-teal-300"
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
                  className="size-4 accent-teal-400"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-teal-300 hover:text-teal-200"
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
            className="w-full rounded-xl bg-teal-400 px-4 py-3 font-semibold text-zinc-950 transition hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Please wait..." : activeTab === "signup" ? "Create account" : "Sign in"}
          </button>
          </form>
        )}

        {socialProviders.length > 0 && (
          <>
            <div className="my-6 flex items-center gap-3 text-xs text-white/40">
              <span className="h-px flex-1 bg-white/10" />
              or continue with
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className={`grid gap-3 ${socialProviders.length === 1 ? "grid-cols-1" : socialProviders.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
              {socialProviders.map((provider) => {
            const Icon = { github: FaGithub, google: FaGoogle, apple: FaApple }[provider];

            if (!Icon) return null;

            return (
              <button
                key={provider}
                type="button"
                onClick={() => onSocialLogin(provider)}
                aria-label={`Continue with ${provider}`}
                className="flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <Icon size={18} />
              </button>
            );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default FrostedAuthCard;
