"use client";

import React from "react";
import Image from "next/image";

import SmartImage from "../../components/SmartImage/SmartImage";

const FeatureSection = () => {

  const isMounted = true;
  const isLoaded = true;
  return (
    <>
      <section className="bg-background relative !z-99 flex h-full w-full items-center justify-center overflow-hidden px-4 pb-32 sm:px-6 lg:px-8">
        <div className="absolute inset-0 h-full w-full" aria-hidden>
          <div
            className="3xl:-top-[0%] 3xl:left-[15%] absolute -top-[10%] left-[15%] z-30 h-full w-full transform bg-center bg-no-repeat opacity-100"
            style={{
              backgroundImage: "url('/ft-background-1.svg')",
              backgroundSize: "contain"
            }} />


          <div
            className="3xl:top-0 3xl:left-[20%] absolute top-[0%] left-0 h-full w-full rotate-2 transform bg-center bg-no-repeat opacity-100"
            style={{
              backgroundImage: "url('/ft-background-2.svg')",
              backgroundSize: "contain"
            }} />

          <div
            className="absolute top-[0%] -left-[25%] h-full w-full transform bg-center bg-no-repeat opacity-100"
            style={{
              backgroundImage: "url('/ft-background-3.svg')",
              backgroundSize: "contain"
            }} />

        </div>

        <div className="relative z-30 flex h-full w-full flex-col items-center justify-center gap-8 pt-16 text-center sm:gap-16 lg:container">
          <div
            className={`bg-background-secondary container-1 relative h-full w-full max-w-[1560px] translate-y-0 transform overflow-hidden rounded-3xl px-4 py-8 opacity-100 min-sm:container lg:h-[500px]`}
            suppressHydrationWarning>

            <div
              className="absolute inset-0 h-full w-full max-md:hidden"
              aria-hidden>

              <div
                className="absolute -top-20 z-10 h-full w-full transform bg-center bg-no-repeat opacity-80 transition-opacity duration-500 ease-out lg:top-0"
                suppressHydrationWarning
                style={{
                  backgroundImage: "url('/background-1.svg')",
                  backgroundSize: "cover"
                }} />


              <div
                className="absolute -top-0 left-0 z-10 h-full w-full transform bg-center bg-no-repeat opacity-80 transition-opacity duration-500 ease-out"
                suppressHydrationWarning
                style={{
                  backgroundImage: "url('/background-2.png')",
                  backgroundSize: "cover"
                }} />


              <div
                className="absolute top-[30%] z-10 h-full w-full transform bg-center bg-no-repeat opacity-60 transition-opacity duration-500 ease-out"
                suppressHydrationWarning
                style={{
                  backgroundImage: "url('/ft-bg-background-3.svg')",
                  backgroundSize: "cover"
                }} />


              <div className="to-background-secondary/20 absolute inset-0 bg-gradient-to-b from-transparent via-transparent opacity-100 transition-opacity duration-500 ease-out" />
            </div>

            <div
              className="absolute inset-0 h-full w-full min-md:hidden"
              aria-hidden>

              <div
                className="absolute top-[0%] left-0 z-10 h-full w-full scale-100 transform bg-center bg-no-repeat opacity-80 transition-opacity duration-500 ease-out sm:top-[0%] sm:left-6"
                style={{
                  backgroundImage: "url('/mb-ft-bg-1.svg')",
                  backgroundSize: "cover"
                }} />


              <div
                className="absolute -top-[0%] left-3 h-full w-full scale-110 transform bg-center bg-no-repeat opacity-80 transition-opacity duration-500 ease-out sm:left-25"
                style={{
                  backgroundImage: "url('/mb-ft-bg-2.svg')",
                  backgroundSize: "cover"
                }} />

            </div>

            <div className="relative z-10 mx-auto flex h-full w-full flex-col-reverse items-center justify-between gap-16 lg:flex-row lg:gap-0">
              <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                <div
                  className={`absolute inset-0 z-10 flex transform items-center justify-center transition-all duration-500 ease-out ${
                  isMounted && isLoaded ?
                  "scale-100 opacity-90" :
                  "scale-75 opacity-0"}`
                  }>

                  <Image
                    src="/ft-blue-bg.svg"
                    alt="StackSats blue circular highlight background SVG"
                    width={580}
                    height={580}
                    className="h-[450px] w-[450px] object-contain sm:h-[500px] sm:w-[500px] lg:h-[550px] lg:w-[550px]"
                    loading="lazy" />

                </div>

                <div className="relative z-20 flex transform">
                  <Image
                    src="/mobile-img.png"
                    alt="StackSats mobile app UI preview on device"
                    width={300}
                    height={300}
                    className="group relative -right-[5%] z-20 h-55 w-fit rounded-[10px] object-contain shadow-md drop-shadow-md transition-all duration-300 ease-out hover:z-30 hover:-translate-y-2 hover:scale-110 hover:shadow-2xl active:z-30 active:-translate-y-2 active:scale-110 active:shadow-2xl lg:top-5 lg:right-[2%] lg:h-[300px] lg:shadow-xl lg:drop-shadow-xl"
                    style={{
                      transform: "translateZ(0)",
                      WebkitBackfaceVisibility: "hidden",
                      backfaceVisibility: "hidden"
                    }}
                    loading="lazy"
                    quality={60}
                    sizes="(max-width: 768px) 180px, 300px" />

                  <Image
                    src="/mobile-img-1.png"
                    alt="StackSats mobile app UI preview on second device"
                    width={300}
                    height={300}
                    className="group relative -top-5 right-[15%] z-10 h-55 w-fit rounded-2xl object-contain shadow-md drop-shadow-md transition-all duration-300 ease-out hover:z-30 hover:-translate-y-2 hover:scale-110 hover:shadow-2xl active:z-30 active:-translate-y-2 active:scale-110 active:shadow-2xl lg:-top-5 lg:h-[300px] lg:shadow-xl lg:drop-shadow-xl"
                    style={{
                      transform: "translateZ(0)",
                      WebkitBackfaceVisibility: "hidden",
                      backfaceVisibility: "hidden"
                    }}
                    loading="lazy"
                    quality={60}
                    sizes="(max-width: 768px) 180px, 300px" />

                </div>
              </div>
              <div className="relative z-10 mx-auto flex h-full w-full flex-col items-baseline justify-center pl-4 text-left">
                <h2
                  className={`transform text-2xl font-bold text-white transition-all duration-300 ease-out max-sm:hidden sm:text-3xl ${
                  isLoaded ?
                  "translate-y-0 opacity-100" :
                  "translate-y-6 opacity-0"}`
                  }>

                  Unlock crypto market insight 🔓
                </h2>
                <h2
                  className={`transform text-left text-xl font-bold text-white transition-all duration-300 ease-out sm:hidden sm:text-3xl ${
                  isLoaded ?
                  "translate-y-0 opacity-100" :
                  "translate-y-6 opacity-0"}`
                  }>

                  Unlock insights 🔓
                </h2>
                <span
                  className={`transform pt-6 text-base font-semibold text-white/80 transition-all duration-300 ease-out ${
                  isLoaded ?
                  "translate-y-0 opacity-100" :
                  "translate-y-6 opacity-0"}`
                  }>

                  Real-time alerts powered by AI, market data & on-chain
                  intelligence.
                </span>

                <div
                  className={`mt-6 transform text-left transition-all duration-300 ease-out sm:mt-8 lg:mt-10 ${
                  isLoaded ?
                  "translate-y-0 opacity-100" :
                  "translate-y-6 opacity-0"}`
                  }>

                  <h3 className="mb-6 text-base font-semibold text-white sm:mb-4 sm:text-lg md:text-xl lg:mb-5">
                    We track everything that moves the market:
                  </h3>

                  <div className="space-y-4 font-semibold sm:space-y-3 lg:space-y-4">
                    <div
                      className={`flex transform items-center gap-2 transition-all duration-400 ease-out sm:items-center sm:gap-3 lg:gap-4 ${
                      isLoaded ?
                      "translate-x-0 opacity-100" :
                      "translate-x-4 opacity-0"}`
                      }>

                      <SmartImage
                        src="/check-circle.svg"
                        alt="Checkmark icon for feature list item"
                        width={20}
                        height={20}
                        className="mt-0.5 flex-shrink-0 sm:mt-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                        loadingStrategy="lazy"
                        imageType="icon" />

                      <span className="text-xs leading-relaxed text-white/90 max-sm:hidden sm:text-sm md:text-base">
                        Large Bitcoin or Ethereum transfers (whale activity)
                      </span>
                      <span className="text-xs leading-relaxed text-white/90 sm:hidden sm:text-sm md:text-base">
                        Large Bitcoin or Ethereum transfers (whale)
                      </span>
                    </div>

                    <div
                      className={`flex transform items-start gap-2 transition-all duration-400 ease-out sm:items-center sm:gap-3 lg:gap-4 ${
                      isLoaded ?
                      "translate-x-0 opacity-100" :
                      "translate-x-4 opacity-0"}`
                      }>

                      <SmartImage
                        src="/check-circle.svg"
                        alt="Check"
                        width={20}
                        height={20}
                        className="mt-0.5 flex-shrink-0 sm:mt-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                        loadingStrategy="lazy"
                        imageType="icon" />

                      <span className="text-xs leading-relaxed text-white/90 max-sm:hidden sm:text-sm md:text-base">
                        Sudden price moves (breakouts, crashes, reversals)
                      </span>
                      <span className="text-xs leading-relaxed text-white/90 min-sm:hidden sm:text-sm md:text-base">
                        Sudden price moves (breakouts, crashes)
                      </span>
                    </div>

                    <div
                      className={`flex transform items-start gap-2 transition-all duration-400 ease-out sm:items-center sm:gap-3 lg:gap-4 ${
                      isLoaded ?
                      "translate-x-0 opacity-100" :
                      "translate-x-4 opacity-0"}`
                      }>

                      <SmartImage
                        src="/check-circle.svg"
                        alt="Check"
                        width={20}
                        height={20}
                        className="mt-0.5 flex-shrink-0 sm:mt-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                        loadingStrategy="lazy"
                        imageType="icon" />

                      <span className="text-xs leading-relaxed text-white/90 max-sm:hidden sm:text-sm md:text-base">
                        Signals from traditional markets (stocks, gold, the
                        dollar)
                      </span>
                      <span className="text-xs leading-relaxed text-white/90 sm:hidden sm:text-sm md:text-base">
                        Key signals from stocks, gold, the dollar
                      </span>
                    </div>

                    <div
                      className={`flex transform items-start gap-2 transition-all duration-400 ease-out sm:items-center sm:gap-3 lg:gap-4 ${
                      isLoaded ?
                      "translate-x-0 opacity-100" :
                      "translate-x-4 opacity-0"}`
                      }>

                      <SmartImage
                        src="/check-circle.svg"
                        alt="Check"
                        width={20}
                        height={20}
                        className="mt-0.5 flex-shrink-0 sm:mt-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                        loadingStrategy="lazy"
                        imageType="icon" />

                      <span className="text-xs leading-relaxed text-white/90 max-sm:hidden sm:text-sm md:text-base">
                        Big news from the U.S. (like interest rate changes or
                        inflation updates)
                      </span>
                      <span className="text-xs leading-relaxed text-white/90 sm:hidden sm:text-sm md:text-base">
                        Big U.S. news (rates, inflation)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`bg-background-secondary container-2 relative h-full w-full max-w-[1560px] transform overflow-hidden rounded-3xl px-4 py-8 transition-all duration-500 ease-out sm:container sm:h-full lg:h-[500px] ${
            isMounted && isLoaded ?
            "translate-y-0 opacity-100" :
            "translate-y-6 opacity-0"}`
            }
            suppressHydrationWarning>

            <div className="absolute inset-0 h-full w-full max-md:hidden">
              <div
                className={`absolute -top-10 z-10 h-full w-full transform transition-opacity duration-500 ease-out lg:top-0 ${"scale-y-[-1] rotate-180 opacity-80"}`}>

                <Image
                  src="/background-1.svg"
                  alt=""
                  fill
                  className="object-none xl:object-cover"
                  loading="lazy"
                  style={{ objectPosition: "center" }} />

              </div>

              <div
                className={`absolute left-0 z-10 h-full w-full transform transition-opacity duration-500 ease-out ${"scale-y-[-1] rotate-180 opacity-80"}`}>

                <Image
                  src="/background-2.png"
                  alt=""
                  fill
                  className="object-none xl:object-cover"
                  loading="lazy"
                  sizes="3900px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div
                className={`absolute top-[30%] z-10 h-full w-full transform transition-opacity duration-500 ease-out ${"scale-y-[-1] rotate-180 opacity-80"}`}>

                <Image
                  src="/ft-bg-background-3.svg"
                  alt=""
                  fill
                  className="object-none xl:object-cover"
                  loading="lazy"
                  sizes="1100px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div
                className={`to-background-secondary/20 absolute inset-0 bg-gradient-to-b from-transparent via-transparent transition-opacity duration-500 ease-out ${"opacity-100"}`} />

            </div>

            <div className="absolute inset-0 h-full w-full min-md:hidden">
              <div
                className={`absolute top-[0%] left-0 z-10 h-full w-full transform transition-opacity duration-500 ease-out sm:top-[0%] sm:left-6 ${"scale-100 opacity-80"}`}>

                <Image
                  src="/mb-ft-bg-1.svg"
                  alt=""
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="1200px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div
                className={`absolute -top-[0%] left-3 h-full w-full transform transition-opacity duration-500 ease-out sm:left-25 ${"scale-110 opacity-80"}`}>

                <Image
                  src="/mb-ft-bg-2.svg"
                  alt=""
                  fill
                  className="object-cover"
                  loading="lazy"
                  style={{ objectPosition: "center" }} />

              </div>
            </div>
            <div className="max-3xl:max-w-[1280px] max-sm:2 relative z-10 mx-auto flex w-full max-w-[1680px] flex-col-reverse items-start justify-between gap-8 lg:flex-row-reverse lg:items-center lg:gap-0">
              <div className="relative container flex h-[30vh] w-full flex-col items-center justify-center gap-4 overflow-hidden text-center sm:h-[35vh] lg:h-[500px]">
                <div className="absolute -top-[25%] z-50 flex rotate-2 transform">
                  <Image
                    src="/blue-meme-4.png"
                    alt="Meme pause illustration"
                    width={650}
                    height={650}
                    className="h-[350px] w-[350px] rounded-b-[80px] object-contain drop-shadow-lg max-sm:hidden sm:h-[450px] sm:w-[450px] lg:h-[650px] lg:w-[650px]"
                    loading="lazy"
                    sizes="(max-width: 640px) 350px, 650px" />

                  <Image
                    src="/blue-meme-2.png"
                    alt="Meme pause illustration"
                    width={400}
                    height={400}
                    className="h-[350px] w-[350px] rounded-b-[80px] object-contain drop-shadow-lg min-sm:hidden sm:h-[400px] sm:w-[400px]"
                    loading="lazy"
                    sizes="(max-width: 640px) 350px, 400px" />

                </div>
              </div>
              <div className="relative z-10 mx-auto flex h-full w-full flex-col items-start justify-center pb-8 text-left max-sm:pl-4 lg:pl-20">
                <h2
                  className={`transform text-2xl font-bold text-white transition-all duration-500 ease-out sm:text-3xl ${
                  isLoaded ?
                  "translate-y-0 opacity-100" :
                  "translate-y-6 opacity-0"}`
                  }>

                  Let us cook, so you don&apos;t get burned 🔥
                </h2>
                <span
                  className={`transform pt-6 text-sm font-semibold text-white/80 transition-all duration-500 ease-out sm:text-base ${
                  isLoaded ?
                  "translate-y-0 opacity-100" :
                  "translate-y-6 opacity-0"}`
                  }>

                  StackSats turns complex market data into clear insights with
                  AI.
                </span>
                <span
                  className={`transform pt-6 text-sm font-semibold text-white/80 transition-all duration-500 ease-out sm:text-base ${
                  isLoaded ?
                  "translate-y-0 opacity-100" :
                  "translate-y-6 opacity-0"}`
                  }>

                  We send you clear, real-time alerts, straight to your phone,
                  in simple language.
                </span>
                <a
                  href="https://checkout.stacksats.ai/b/14A5kD6ZG0bi7f9fx66sw04"
                  className={`btn group relative mt-12 transform flex-row-reverse items-center justify-center gap-2 bg-[#FF9400] !py-2 !font-bold uppercase transition-all duration-300 ease-out hover:scale-105 hover:bg-[#FF9400]/90 hover:shadow-lg hover:shadow-[#FF9400]/30 active:scale-105 active:bg-[#FF9400]/90 active:shadow-lg active:shadow-[#FF9400]/30 max-sm:w-fit sm:!px-8 sm:text-base md:flex ${
                  isLoaded ?
                  "translate-y-0 opacity-100" :
                  "translate-y-4 opacity-0"}`
                  }
                  style={{
                    textShadow: "1px 2px 6px rgba(0, 0, 0, 0.9)",
                    boxShadow: "0 4px 8px rgba(255, 148, 0, 0.3)"
                  }}
                  rel="noopener noreferrer"
                  target="_blank">

                  <span className="relative z-10 flex flex-row-reverse items-center justify-center gap-1 text-sm">
                    <SmartImage
                      src="/lock.svg"
                      alt="Lock icon"
                      width={24}
                      height={24}
                      className="inline-block h-6 w-6"
                      loadingStrategy="lazy"
                      imageType="icon" />

                    Start 7 day free trial
                  </span>
                  <div className="absolute inset-0 rounded-[43px] bg-gradient-to-r from-[#FF9400]/20 via-white/10 to-[#FF9400]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"></div>
                </a>
              </div>
            </div>
          </div>
          <div
            className="bg-background-secondary container-3 relative h-full w-full max-w-[1560px] overflow-hidden rounded-3xl px-4 py-8 sm:container lg:h-[500px]"
            suppressHydrationWarning>

            <div className="absolute inset-0 h-full w-full max-md:hidden">
              <div className="absolute -top-[6%] z-10 h-full w-full opacity-50 max-lg:scale-140 lg:top-0">
                <Image
                  src="/ft-mb-bg-1.svg"
                  alt=""
                  fill
                  className="object-none xl:object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 800px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div className="absolute -top-[2%] left-0 z-10 h-full w-full opacity-50 max-lg:scale-145 lg:-top-0">
                <Image
                  src="/ft-mb-bg-2.svg"
                  alt=""
                  fill
                  className="object-none xl:object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 800px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div className="3xl:top-[30%] 3xl:-left-[4%] 3xl:-rotate-5 3xl:scale-110 absolute top-[15%] z-10 h-full w-full scale-140 opacity-60 lg:top-[18%] lg:-left-[1%]">
                <Image
                  src="/ft-mb-bg-3.svg"
                  alt=""
                  fill
                  className="3xl:object-cover object-contain"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 600px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div className="to-background-secondary/20 absolute inset-0 bg-gradient-to-b from-transparent via-transparent opacity-100" />
            </div>

            <div className="absolute inset-0 h-full w-full min-md:hidden">
              <div className="absolute top-[0%] left-0 z-10 h-full w-full scale-100 opacity-80 sm:top-[0%] sm:left-6">
                <Image
                  src="/mb-ft-bg-1.svg"
                  alt=""
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 600px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div className="absolute -top-[0%] left-3 h-full w-full scale-110 opacity-80 sm:left-25">
                <Image
                  src="/mb-ft-bg-2.svg"
                  alt=""
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 600px"
                  style={{ objectPosition: "center" }} />

              </div>
            </div>

            
            <div className="relative z-10 mx-auto flex h-full w-full flex-col-reverse items-center justify-between gap-16 sm:pb-16 lg:flex-row lg:gap-0">
              <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                <div className="absolute inset-0 z-10 flex scale-100 items-center justify-center opacity-90">
                  <Image
                    src="/ft-blue-bg.svg"
                    alt="StackSats blue circular highlight background SVG"
                    width={180}
                    height={180}
                    className="h-74 w-74 object-contain sm:h-[20px] sm:w-[20px] lg:h-[550px] lg:w-[550px]"
                    loading="lazy" />

                </div>

                <div className="relative z-20 flex">
                  <Image
                    src="/Silver.png"
                    alt="iPad with StackSats crypto trading interface"
                    width={440}
                    height={440}
                    className="group relative z-20 h-54 w-54 rounded-2xl object-contain shadow-blue-500/10 drop-shadow transition-all duration-200 ease-out hover:z-30 hover:-translate-y-2 hover:scale-105 active:z-30 active:-translate-y-2 active:scale-105 sm:h-[200px] sm:w-[300px] lg:h-96 lg:w-96"
                    loading="lazy"
                    quality={60}
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 300px, 384px"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAKAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA//9k=" />

                </div>
              </div>
              <div className="relative z-10 flex h-full w-full flex-col items-baseline justify-center text-left max-sm:pl-4">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Only high-quality alerts 🤌
                </h2>
                <span className="font-semibold text-white/80 max-sm:py-8 sm:pb-8">
                  Not every move triggers an alert. StackSats filters with
                  precision:
                </span>

                <div className="space-y-3 font-semibold sm:space-y-3 lg:space-y-3">
                  <div className="flex items-start gap-2 sm:items-center sm:gap-3 lg:gap-4">
                    <SmartImage
                      src="/check-circle.svg"
                      alt="Check"
                      width={20}
                      height={20}
                      className="mt-0.5 flex-shrink-0 sm:mt-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                      loadingStrategy="lazy"
                      imageType="icon" />

                    <span className="text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
                      Multi-signal validation
                    </span>
                  </div>

                  <div className="flex items-start gap-2 sm:items-center sm:gap-3 lg:gap-4">
                    <SmartImage
                      src="/check-circle.svg"
                      alt="Check"
                      width={20}
                      height={20}
                      className="mt-0.5 flex-shrink-0 sm:mt-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                      loadingStrategy="lazy"
                      imageType="icon" />

                    <span className="text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
                      Backtested confirmation
                    </span>
                  </div>

                  <div className="flex items-start gap-2 sm:items-center sm:gap-3 lg:gap-4">
                    <SmartImage
                      src="/check-circle.svg"
                      alt="Check"
                      width={20}
                      height={20}
                      className="mt-0.5 flex-shrink-0 sm:mt-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                      loadingStrategy="lazy"
                      imageType="icon" />

                    <span className="text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
                      Momentum, volatility & timing
                    </span>
                  </div>
                </div>
                <span className="mt-8 text-sm font-semibold sm:mt-6 sm:text-base">
                  Only the strongest signals get through.
                </span>
              </div>
            </div>
          </div>
          <div
            className="bg-background-secondary container-4 relative h-full w-full max-w-[1560px] overflow-hidden rounded-3xl px-4 py-8 sm:container lg:h-[500px]"
            suppressHydrationWarning>

            <div className="absolute inset-0 h-full w-full max-md:hidden">
              <div className="absolute -top-18 z-10 h-full w-full opacity-100 max-lg:scale-140 lg:top-0">
                <Image
                  src="/ft-mb-bg-4.svg"
                  alt=""
                  fill
                  className="object-none xl:object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 800px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div className="absolute -top-10 left-0 z-10 h-full w-full opacity-100 max-lg:scale-145 lg:-top-0">
                <Image
                  src="/ft-mb-bg-5.svg"
                  alt=""
                  fill
                  className="object-none xl:object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 800px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div className="3xl:top-[30%] 3xl:-left-[4%] 3xl:-rotate-5 3xl:scale-110 absolute top-[15%] z-10 h-full w-full scale-110 lg:top-[18%] lg:left-[1%]">
                <Image
                  src="/ft-mb-bg-6.svg"
                  alt=""
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 600px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div className="to-background-secondary/20 absolute inset-0 bg-gradient-to-b from-transparent via-transparent opacity-100" />
            </div>

            <div className="absolute inset-0 h-full w-full min-md:hidden">
              <div className="absolute top-[0%] left-0 z-10 h-full w-full scale-100 opacity-80 sm:top-[0%] sm:left-6">
                <Image
                  src="/mb-ft-bg-1.svg"
                  alt=""
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 600px"
                  style={{ objectPosition: "center" }} />

              </div>

              <div className="absolute -top-[0%] left-3 h-full w-full scale-110 opacity-80 sm:left-25">
                <Image
                  src="/mb-ft-bg-2.svg"
                  alt=""
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 600px"
                  style={{ objectPosition: "center" }} />

              </div>
            </div>
            <div className="max-3xl:max-w-[1280px] relative z-10 mx-auto flex h-full w-full max-w-[1680px] flex-col-reverse items-start justify-between gap-6 lg:flex-row-reverse lg:gap-0 2xl:items-center">
              <div className="relative container flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                <div className="absolute inset-0 z-10 flex scale-100 items-center justify-center opacity-90">
                  <Image
                    src="/ft-blue-bg.svg"
                    alt="StackSats blue circular highlight background SVG"
                    width={180}
                    height={180}
                    className="h-74 w-74 object-contain sm:h-[20px] sm:w-[20px] lg:h-[520px] lg:w-[520px]"
                    loading="lazy" />

                </div>

                <div className="relative -top-10 right-3 z-30 flex rotate-2 opacity-100 sm:-top-10 sm:right-6 sm:rotate-1">
                  <Image
                    src="/holiday.svg"
                    alt="Holiday vacation illustration"
                    width={400}
                    height={400}
                    className="relative z-30 h-64 w-64 rounded-b-[80px] object-contain drop-shadow-lg sm:h-full sm:w-full lg:h-[400px] lg:w-[400px]"
                    loading="lazy"
                    quality={75}
                    sizes="(max-width: 640px) 256px, 400px" />

                </div>
              </div>
              <div className="relative z-10 mx-auto flex h-full w-full flex-col items-start justify-center pb-8 text-left max-sm:pl-4 lg:pl-20">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Alerts that help you 😎
                </h2>
                <span className="pt-6 text-sm font-semibold text-white/80 sm:text-base">
                  Most platforms send cold, raw alerts.
                </span>
                <span className="pt-2 text-sm text-white/70 sm:text-base">
                  &quot;5,000 BTC moved to an exchange.&quot;
                </span>
                <span className="pt-2 text-sm font-semibold text-white sm:text-base">
                  No context. No explanation. No action.
                </span>
                <div className="pt-2 text-sm font-semibold text-white sm:text-base">
                  <ul className="space-y-1 pl-6">
                    <li className="list-disc">
                      They don&apos;t connect signals.
                    </li>
                    <li className="list-disc">They just show isolated data.</li>
                    <li className="list-disc">
                      They won&apos;t tell you what it means.
                    </li>
                  </ul>
                </div>
                <span className="pt-2 text-sm font-semibold text-white sm:text-base">
                  But <span className="text-secondary">STACKSATS</span> does. We
                  show you what&apos;s happening, what it means, and what you
                  can do with it.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>);

};

export default FeatureSection;