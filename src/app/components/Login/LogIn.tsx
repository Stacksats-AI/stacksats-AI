"use client";

import React, { useState } from "react";
import SmartImage from "../SmartImage/SmartImage";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import Link from "next/link";
import { useSignIn } from "@clerk/nextjs";
import { mapClerkError } from "@/lib/authErrors";
import useOnlineStatus from "@/lib/useOnlineStatus";
import { useRouter } from "next/navigation";

const LogIn = () => {
  const { isLoaded, signIn, setActive } = useSignIn();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [errorType, setErrorType] = useState<
    "" | "email" | "password" | "general">(
    "");
  const [lastErrorCode, setLastErrorCode] = useState<string | undefined>(
    undefined
  );
  const [isLoading, setIsLoading] = useState(false);
  const online = useOnlineStatus();


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const clearError = () => {
    if (error) {
      setError("");
      setErrorType("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLoaded) return;


    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const signInAttempt = await signIn.create({
        identifier: email.toLowerCase().trim(),
        password
      });

      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace("/alerts");
      } else if (signInAttempt.status === "needs_first_factor") {
        setError("Additional verification required. Please check your email.");
      } else {

        console.error("Sign in incomplete:", signInAttempt);
        setError("Unable to complete sign in. Please try again.");
      }
    } catch (err) {
      console.error("Error during sign in:", err);
      const clerkError = err as {
        errors?: Array<{message: string;code?: string;}>;
      };
      const errorCode = clerkError.errors?.[0]?.code;
      const fallbackMessage = clerkError.errors?.[0]?.message;
      const mapped = mapClerkError(errorCode, fallbackMessage);
      setError(mapped.message);
      setErrorType(
        mapped.type === "email" ?
        "email" :
        mapped.type === "password" ?
        "password" :
        "general"
      );
      setLastErrorCode(errorCode);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative flex h-full min-h-[100svh] w-fit flex-col items-center justify-center *:overflow-x-hidden">
      <div className="bg-background-secondary relative flex h-full w-full flex-col items-center justify-center rounded-xl px-6 pt-2 pb-6 shadow-lg">
        <div className="mb-6 flex h-full w-full items-center justify-center">
          <SmartImage
            src="/favicon.svg"
            alt="StackSats Logo"
            width={40}
            height={40}
            loadingStrategy="important"
            imageType="logo"
            className="relative z-10 inline-block h-14 w-14 align-middle md:h-12 md:w-12 lg:h-20 lg:w-20" />

        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col items-start justify-center space-y-2 text-center">

          <span className="text-secondary font-bold">Email Address</span>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError();
            }}
            required
            disabled={isLoading || !online}
            aria-label="Email address"
            aria-invalid={errorType === "email"}
            aria-describedby={errorType === "email" ? "email-error" : undefined}
            className="text-background-secondary w-full rounded border border-gray-300 bg-[#E0E0E0] px-3 py-2 focus:border-blue-500 focus:outline-none disabled:opacity-50" />

          {errorType === "email" &&
          lastErrorCode === "form_identifier_not_found" &&
          <div
            id="email-error"
            className="w-full rounded border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs"
            role="alert">

                <div className="flex items-center justify-between">
                  <span className="text-red-500">{error}</span>
                  <Link
                href="/sign-up"
                className="text-blue-400 underline hover:text-blue-300">

                    Create account
                  </Link>
                </div>
              </div>
          }{" "}
          <div className="flex w-full items-center justify-between pt-4">
            <span className="text-secondary font-bold">Password</span>
            <Link
              href="/forgot-password"
              className="text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300 sm:text-base">

              Forgot password?
            </Link>
          </div>
          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearError();
              }}
              required
              disabled={isLoading || !online}
              aria-label="Password"
              aria-invalid={errorType === "general"}
              aria-describedby={
              errorType === "general" ? "password-error" : undefined
              }
              className="text-background-secondary w-full rounded border border-gray-300 bg-[#E0E0E0] px-3 py-2 pr-10 focus:border-blue-500 focus:outline-none disabled:opacity-50" />

            <button
              type="button"
              onClick={togglePasswordVisibility}
              disabled={isLoading}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-800 hover:text-black focus:outline-none disabled:opacity-50">

              {showPassword ?
              <AiFillEyeInvisible size={20} /> :

              <AiFillEye size={20} />
              }
            </button>
          </div>
          {error && errorType === "general" &&
          <div
            id="password-error"
            className="w-full rounded border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-500"
            role="alert">

              {error}
            </div>
          }{" "}
          {!online &&
          <p
            className="mt-2 text-[10px] font-semibold text-yellow-400"
            aria-live="polite">

              Offline. Reconnect to log in.
            </p>
          }
          
          <div id="clerk-captcha" className="flex w-full justify-center" />
          {error && error.toLowerCase().includes("captcha") &&
          <div
            className="mt-2 w-full text-center text-xs font-semibold text-red-500"
            aria-live="assertive">

              Error loading CAPTCHA. On iOS PWA, CAPTCHA may not load reliably.
              <br />
              Please open this page in Safari or try again.
              {typeof window !== "undefined" &&
            <>
                  {" "}
                  <Link
                href="/Log-in"
                target="_blank"
                className="text-blue-400 underline hover:text-blue-300">

                    Open in browser
                  </Link>
                </>
            }
            </div>
          }
          <div className="flex w-full flex-col items-center justify-center pt-24">
            <button
              type="submit"
              disabled={isLoading || !isLoaded || !online}
              className="mx-auto w-fit transform cursor-pointer rounded-3xl bg-[#FF9400] px-6 py-2 text-base font-semibold text-white transition-all duration-300 ease-in-out hover:scale-[1.02] hover:bg-[#E6850A] hover:shadow-lg hover:shadow-[#FF9400]/30 focus:ring-4 focus:ring-[#FF9400]/50 focus:outline-none active:scale-[0.98] active:duration-75 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:opacity-60 disabled:hover:scale-100 disabled:hover:shadow-none">

              {!isLoaded ?
              "Loading..." :
              isLoading ?
              "Signing in..." :
              !online ?
              "Offline" :
              "Login"}
            </button>
            <div className="w-full pt-6 text-center text-wrap">
              <span className="block text-[10px] leading-relaxed font-semibold text-white">
                This site is protected by reCAPTCHA and the Google <br />
                <Link
                  href="/privacy-policy"
                  className="cursor-pointer text-blue-400 underline hover:text-blue-300">

                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/terms-of-service"
                  className="cursor-pointer text-blue-400 underline hover:text-blue-300">

                  Terms of Service
                </Link>{" "}
                apply.
              </span>
            </div>
          </div>
        </form>

        <div className="absolute top-6 right-6">
          <Link href="/">
            <SmartImage
              src="/close.svg"
              alt="Close"
              width={20}
              height={20}
              loadingStrategy="important"
              imageType="logo"
              className="relative z-10 inline-block h-6 w-6 align-middle" />

          </Link>
        </div>
      </div>

      <div className="pt-6 text-center text-wrap">
        <span className="font-semibold text-black">
          Don&apos;t have an account?{" "}
          <Link href="/sign-up" className="text-blue-400 hover:text-blue-300">
            Sign Up
          </Link>
        </span>
      </div>
    </section>);

};

export default LogIn;