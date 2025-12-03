"use client";

import { Navbar } from "./components";
import Image from "next/image";
import Link from "next/link";

export default function AlertsPage() {
  return (
    <div className="relative z-0 flex min-h-[100svh] flex-col overflow-hidden font-sans">
      
      <div className="absolute top-0 right-0 left-0 -z-1 h-[100svh] w-full">
        <div className="3xl:-top-[0%] 3xl:left-[0%] absolute -top-[10%] left-[0%] h-[120%] w-[120%] transform transition-opacity duration-500 ease-out">
          <Image
            src="/bg-white-1.svg"
            alt="StackSats abstract blue vector background SVG"
            fill
            className="w-full scale-160 object-cover"
            loading="lazy"
            style={{ objectPosition: "center" }} />

        </div>

        <div className="3xl:top-0 3xl:left-[20%] 3xl:h-[120%] absolute top-[10%] -right-[20%] h-full w-full -rotate-5 transform transition-opacity duration-500 ease-out">
          <Image
            src="/bg-white-2.svg"
            alt="StackSats secondary abstract blue vector background SVG"
            fill
            className="w-full scale-160 object-cover"
            loading="lazy"
            sizes="3900px"
            style={{ objectPosition: "center" }} />

        </div>
        <div
          className={
          "absolute top-[25%] left-[10%] h-full w-full transform transition-opacity duration-500 ease-out"
          }>

          <Image
            src="/bg-white-3.svg"
            alt="StackSats tertiary abstract blue vector background SVG"
            fill
            className="w-full scale-160 object-cover"
            loading="lazy"
            sizes="3900px"
            style={{ objectPosition: "center" }} />

        </div>
      </div>

      <Navbar
        isTransparent={{
          desktop: false,
          tablet: false,
          mobile: false
        }}
        backgroundColor={{
          desktop: undefined,
          tablet: "rgba(30, 41, 59, 0.9)",
          mobile: "rgba(0, 43, 78, 1)"
        }}
        zIndex={100} />

      <div className="relative z-50 flex min-h-[100svh] items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="container flex w-full items-center justify-center">
          <div className="flex max-w-7xl flex-col items-center justify-center text-center text-[#002B4E]">
            
            <h1 className="animate-[fadeInUp_0.8s_ease-out_0.2s_both] pb-3 text-2xl font-semibold sm:pb-4 sm:text-3xl md:pb-5 md:text-4xl lg:text-5xl">
              Oh no, This page was not found
            </h1>

            
            <span className="mb-4 animate-[fadeInUp_0.8s_ease-out_0.5s_both] text-sm font-semibold sm:mb-6 sm:text-lg md:mb-8 md:text-xl lg:text-2xl">
              Go back to STACKSATS and start stacking!
            </span>

            
            <div className="mb-6 animate-[fadeInUp_0.8s_ease-out_0.8s_both] sm:mb-8">
              <Image
                src="/not-found.svg"
                alt="Not Found"
                width={550}
                height={550}
                className="h-64 w-64 transform animate-[float_6s_ease-in-out_infinite] cursor-pointer transition-all duration-700 ease-in-out hover:scale-110 hover:-rotate-3 hover:drop-shadow-2xl sm:h-80 sm:w-80 md:h-96 md:w-96 lg:h-[550px] lg:w-[550px]" />

            </div>

            
            <div className="animate-[fadeInUp_0.8s_ease-out_1.1s_both]">
              <Link
                href="/"
                className="inline-block transform rounded-3xl bg-[#FF9400] px-6 py-2 text-sm font-semibold text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#ff8800] hover:shadow-[0_0_30px_rgba(255,148,0,0.6)] focus:ring-4 focus:ring-[#FF9400]/30 focus:outline-none active:scale-95 active:shadow-[0_0_20px_rgba(255,148,0,0.8)] sm:px-10 sm:py-2.5 sm:text-base md:px-12 md:py-3 md:text-lg lg:px-16">

                Go to homepage
              </Link>
            </div>
          </div>
        </div>
      </div>

      
      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-10px) rotate(1deg);
          }
          50% {
            transform: translateY(-5px) rotate(0deg);
          }
          75% {
            transform: translateY(-15px) rotate(-1deg);
          }
        }
      `}</style>
    </div>);

}