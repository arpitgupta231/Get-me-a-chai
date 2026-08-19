"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { getProviders, getSession, signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import FrostedAuthCard from "@/components/FrostedAuthCard";

const OAUTH_ORDER = ["github", "google", "apple"];

function LoginContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [providers, setProviders] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const callbackUrl = searchParams.get("callbackUrl");

  const socialProviders = useMemo(
    () => OAUTH_ORDER.filter((provider) => providers?.[provider]),
    [providers]
  );

  useEffect(() => {
    getProviders().then((availableProviders) => {
      setProviders(availableProviders || {});
    });
  }, []);

  useEffect(() => {
    if (session?.user?.name) {
      router.replace(callbackUrl || `/${session.user.name}`);
    }
  }, [callbackUrl, router, session]);

  async function handleCredentials(mode, formData) {
    setIsLoading(true);
    setErrorMessage("");

    const result = await signIn("credentials", {
      redirect: false,
      email: formData.email,
      password: formData.password,
      firstName: formData.firstName,
      lastName: formData.lastName,
      phoneNumber: formData.phoneNumber,
      mode,
      callbackUrl: callbackUrl || "/",
    });

    if (result?.error) {
      setErrorMessage(
        result.error === "CredentialsSignin"
          ? "Invalid email or password."
          : result.error
      );
      setIsLoading(false);
      return;
    }

    const nextSession = await getSession();
    const nextUrl = callbackUrl || (nextSession?.user?.name ? `/${nextSession.user.name}` : "/");

    window.location.assign(nextUrl);
  }

  if (status === "loading" || session) {
    return null;
  }

  return (
    <FrostedAuthCard
      initialTab="signin"
      isLoading={isLoading}
      errorMessage={errorMessage}
      showSignUp
      showCredentials={Boolean(providers?.credentials)}
      socialProviders={socialProviders}
      onSignIn={(_, formData) => handleCredentials("signin", formData)}
      onSignUp={(_, formData) => handleCredentials("signup", formData)}
      onSocialLogin={(provider) => signIn(provider, { callbackUrl: callbackUrl || "/login" })}
      onForgotPassword={() => setErrorMessage("Password reset is not available yet.")}
      onClose={() => router.push("/")}
    />
  );
}

export default function Login() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  );
}
