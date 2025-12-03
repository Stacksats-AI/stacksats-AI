"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AiFillCheckCircle } from "react-icons/ai";

interface AuthSuccessProps {
  type: "login" | "signup";
  email?: string;
}

const AuthSuccess = ({ type }: AuthSuccessProps) => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (typeof window !== "undefined") {
          sessionStorage.setItem("transition-trigger", "true");
        }
      } catch (error) {}
      router.replace("/alerts");
    }, 1500);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm duration-200">
      <div className="animate-in zoom-in-95 relative mx-4 flex w-full max-w-sm flex-col items-center space-y-4 rounded-2xl bg-white p-8 shadow-2xl duration-300">
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-full bg-green-500/30 duration-1000"></div>
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
            <AiFillCheckCircle className="h-10 w-10 text-green-500" />
          </div>
        </div>

        <div className="space-y-1 text-center">
          <h2 className="text-xl font-bold text-gray-900">
            {type === "login" ? "Welcome Back!" : "Success!"}
          </h2>
          <p className="text-sm text-gray-600">
            {type === "login"
              ? "You've successfully signed in"
              : "Your account has been created"}
          </p>
        </div>

        <div className="w-full overflow-hidden rounded-full bg-gray-200">
          <div className="h-1 animate-[progress_1.5s_ease-in-out] rounded-full bg-[#FF9400]"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default AuthSuccess;
