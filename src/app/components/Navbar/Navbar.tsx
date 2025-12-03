"use client";

import React, { useState, useEffect } from "react";
import SmartImage from "../SmartImage/SmartImage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { navigateToAlertsWithLoadingBrowser } from "../PWANavigation/PWANavigation";
import { useLoading } from "../LoadingProvider";
import AppleAppModal from "../AppleAppModal/AppleAppModal";
import { useUser, useClerk } from "@clerk/nextjs";

interface ResponsiveTransparency {
  desktop?: boolean;
  tablet?: boolean;
  mobile?: boolean;
}

interface ResponsiveBackgroundColor {
  desktop?: string;
  tablet?: string;
  mobile?: string;
}

interface NavbarProps {
  backgroundColor?: string | ResponsiveBackgroundColor;
  isTransparent?: boolean | ResponsiveTransparency;
  zIndex?: number;
  className?: string;
}

const Navbar = ({
  backgroundColor,
  isTransparent = true,
  zIndex = 50,
  className = "",
}: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [currentDevice, setCurrentDevice] = useState<
    "desktop" | "tablet" | "mobile"
  >("desktop");

  const [isAppleModalOpen, setIsAppleModalOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { startLoading, stopLoading } = useLoading();

  const { isSignedIn } = useUser();
  const { signOut } = useClerk();

  const handleSignOut = async () => {
    try {
      await signOut();
      setIsMobileMenuOpen(false);

      router.replace("/");
    } catch (error) {
      console.error("Error signing out:", error);

      setIsMobileMenuOpen(false);
      router.replace("/");
    }
  };

  const isLinkActive = (path: string) => {
    return pathname === path;
  };

  const handleAlertsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateToAlertsWithLoadingBrowser(router, startLoading, stopLoading);
    setIsMobileMenuOpen(false);
  };

  const handleAppleClick = () => {
    setIsAppleModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleAndroidClick = async () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(display-mode: standalone)").matches
    ) {
      return;
    }
    alert(
      'To install: Open browser menu > "Add to Home Screen" or "Install App"'
    );
    setIsMobileMenuOpen(false);
  };

  const getDeviceType = (): "desktop" | "tablet" | "mobile" => {
    if (typeof window === "undefined") return "desktop";
    const width = window.innerWidth;
    if (width < 768) return "mobile";
    if (width < 1024) return "tablet";
    return "desktop";
  };

  const getCurrentTransparency = (): boolean => {
    if (typeof isTransparent === "boolean") return isTransparent;

    const device = currentDevice;
    if (isTransparent && typeof isTransparent === "object") {
      return isTransparent[device] ?? true;
    }
    return true;
  };

  const getCurrentBackgroundColor = (): string | undefined => {
    if (typeof backgroundColor === "string") return backgroundColor;

    const device = currentDevice;
    if (backgroundColor && typeof backgroundColor === "object") {
      return backgroundColor[device];
    }
    return undefined;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${window.scrollY}px`;

      const handleEscKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsMobileMenuOpen(false);
        }
      };

      document.addEventListener("keydown", handleEscKey);

      return () => {
        document.removeEventListener("keydown", handleEscKey);
      };
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || "0") * -1);
      }
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }

      scrollTimeout = setTimeout(() => {
        const scrollTop = window.scrollY;
        setIsScrolled(scrollTop > 0);

        if (currentDevice === "desktop") {
          const scrollDirection = scrollTop > lastScrollY ? "down" : "up";
          const scrollThreshold = 10;

          if (
            scrollDirection === "down" &&
            scrollTop > scrollThreshold &&
            Math.abs(scrollTop - lastScrollY) > 5
          ) {
            setIsNavbarVisible(false);
          } else if (scrollDirection === "up" || scrollTop <= scrollThreshold) {
            setIsNavbarVisible(true);
          }
        } else {
          setIsNavbarVisible(true);
        }

        setLastScrollY(scrollTop);
      }, 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
    };
  }, [lastScrollY, currentDevice]);

  useEffect(() => {
    const handleResize = () => {
      setCurrentDevice(getDeviceType());
    };

    setCurrentDevice(getDeviceType());

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleCloseMobileMenu = () => {
      setIsMobileMenuOpen(false);
    };

    window.addEventListener("close-mobile-menu", handleCloseMobileMenu);
    return () =>
      window.removeEventListener("close-mobile-menu", handleCloseMobileMenu);
  }, []);

  const HamburgerIcon = () => (
    <svg
      width="24"
      height="14"
      viewBox="0 0 24 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 13C10 13.5523 10.4477 14 11 14H23C23.5523 14 24 13.5523 24 13C24 12.4477 23.5523 12 23 12H11C10.4477 12 10 12.4477 10 13ZM0 7C0 7.55228 0.447715 8 1 8L23 8C23.5523 8 24 7.55228 24 7C24 6.44772 23.5523 6 23 6H1C0.447716 6 0 6.44772 0 7ZM6 0C5.44771 0 5 0.447715 5 1C5 1.55228 5.44772 2 6 2H23C23.5523 2 24 1.55228 24 1C24 0.447715 23.5523 0 23 0H6Z"
        fill="currentColor"
      />
    </svg>
  );

  const ArrowIcon = () => (
    <svg
      width="12"
      height="12"
      viewBox="0 0 17 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0.56 0.799998H7.64L16.36 9.76L7.64 18.72H0.56L9.32 9.76L0.56 0.799998Z"
        fill="#08a1f2"
      />
    </svg>
  );

  const getNavbarStyle = () => {
    const baseStyle: React.CSSProperties = {};

    if (zIndex && !isMobileMenuOpen) {
      baseStyle.zIndex = zIndex;
    } else if (isMobileMenuOpen) {
      baseStyle.zIndex = 40;
    }

    return baseStyle;
  };

  const getNavbarClasses = () => {
    const currentTransparent = getCurrentTransparency();
    const currentBgColor = getCurrentBackgroundColor();

    let classes =
      "text-secondary-foreground w-full pt-2 transition-all duration-300 ease-in-out";

    if (isMobileMenuOpen) {
      classes += " backdrop-blur-md shadow-lg";
    } else if (currentTransparent && !isScrolled) {
      classes += " bg-transparent";
    } else if (currentBgColor && isScrolled) {
      classes += " backdrop-blur-md shadow-lg";
    } else if (isScrolled || !currentTransparent) {
      classes += " bg-background-secondary backdrop-blur-md shadow-lg";
    } else {
      classes += " bg-transparent";
    }

    if (className) {
      classes += ` ${className}`;
    }

    return classes;
  };

  const getNavbarBackgroundStyle = (): React.CSSProperties => {
    const currentTransparent = getCurrentTransparency();
    const currentBgColor = getCurrentBackgroundColor();

    const baseStyle: React.CSSProperties = {
      position: "relative",
      transform: "none",
      willChange: "auto",
    };

    if (isMobileMenuOpen) {
      return {
        ...baseStyle,
        backgroundColor: "rgba(30, 41, 59, 0.85)",
      };
    }
    if (currentBgColor && isScrolled && !currentTransparent) {
      return { ...baseStyle, backgroundColor: currentBgColor };
    }
    return baseStyle;
  };

  const statsBar = (
    <nav
      className={`relative w-full overflow-hidden bg-white ${isMobileMenuOpen ? "z-30" : "z-100"}`}
    >
      <div className="text-background-secondary container mx-auto hidden items-center justify-end overflow-x-auto border-b py-1 whitespace-nowrap sm:gap-4 xl:flex">
        <div
          className="border-border/20 absolute top-1.5 left-2 flex w-full gap-4 text-xs xl:text-sm"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <span className="min-w-max">
            24h Volume <span className="text-secondary">$354,350,762,469</span>{" "}
            <span style={{ color: "#5aa99c" }}>+67.61%</span>
          </span>
          <span className="min-w-max">
            Open Interest{" "}
            <span className="text-secondary">$143,737,581,212</span>{" "}
            <span style={{ color: "#ef4444" }}>-1.38%</span>
          </span>
          <span className="min-w-max">
            24h Liquidation <span className="text-secondary">$969,235,842</span>{" "}
            <span style={{ color: "#5aa99c" }}>+342.07%</span>
          </span>
          <span className="min-w-max">
            24h Long/Short <span className="text-secondary">48.17%/51.83%</span>
          </span>
        </div>
        <div className="3xl:pr-7 flex w-full items-end justify-end gap-2 text-xs font-semibold lg:gap-4 xl:gap-8 2xl:text-sm">
          {isSignedIn ? (
            <>
              <Link
                href="/settings"
                className="group relative whitespace-nowrap transition-all duration-300 ease-in-out hover:scale-105 hover:text-[#E18B2C]"
              >
                <span className="relative z-10">My Account</span>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 ease-in-out group-hover:w-full"></div>
              </Link>
              <button
                onClick={handleSignOut}
                className="group relative cursor-pointer whitespace-nowrap transition-all duration-300 ease-in-out hover:scale-105 hover:text-[#E18B2C]"
              >
                <span className="relative z-10">Sign Out</span>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 ease-in-out group-hover:w-full"></div>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/Log-in"
                className="group relative whitespace-nowrap transition-all duration-300 ease-in-out hover:scale-105 hover:text-[#E18B2C]"
              >
                <span className="relative z-10">Login</span>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 ease-in-out group-hover:w-full"></div>
              </Link>
              <Link
                href="/sign-up"
                className="group relative whitespace-nowrap transition-all duration-300 ease-in-out hover:scale-105 hover:text-[#E18B2C]"
              >
                <span className="relative z-10">Sign up</span>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 ease-in-out group-hover:w-full"></div>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );

  return (
    <div
      className={`sticky top-0 w-full transition-transform duration-300 ease-in-out ${
        currentDevice === "desktop" && !isNavbarVisible && !isMobileMenuOpen
          ? "-translate-y-full"
          : "translate-y-0"
      }`}
      style={{
        zIndex: isMobileMenuOpen ? 10000 : zIndex,
      }}
    >
      {statsBar}
      <nav
        className={getNavbarClasses()}
        style={{
          ...getNavbarStyle(),
          ...getNavbarBackgroundStyle(),
        }}
      >
        <div className="container mx-auto pb-2">
          <div className="flex h-20 items-center justify-between">
            <div className="flex flex-shrink-0 items-center">
              <Link
                href="/"
                className="group relative flex items-center transition-all duration-300 ease-in-out hover:scale-105"
              >
                <SmartImage
                  src="/favicon.svg"
                  alt="StackSats Logo"
                  width={40}
                  height={40}
                  loadingStrategy="important"
                  imageType="logo"
                  className="relative z-10 inline-block h-10 w-10 align-middle transition-all duration-300 ease-in-out group-hover:brightness-110 group-hover:drop-shadow-[0_0_15px_rgba(8,161,242,0.6)] md:h-12 md:w-12 lg:h-14 lg:w-14"
                />

                <div className="bg-gradient-radial from-secondary/30 via-secondary/10 absolute inset-0 scale-100 rounded-full to-transparent opacity-0 transition-all duration-300 group-hover:scale-150 group-hover:opacity-100"></div>
                <span className="pl-2 text-lg font-semibold text-white md:hidden">
                  StackSats
                </span>
              </Link>
            </div>
            <div className="hidden pt-6 md:block">
              <div className="ml-10 flex items-baseline space-x-10">
                <button
                  onClick={handleAlertsClick}
                  className={`group relative cursor-pointer rounded-md px-3 py-2 font-medium transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/10 hover:text-white ${
                    isLinkActive("/alerts")
                      ? "scale-105 bg-white/10 text-white"
                      : ""
                  }`}
                >
                  <span className="relative z-10">Alerts</span>
                  <div
                    className={`absolute inset-0 rounded-md bg-gradient-to-r from-transparent via-white/5 to-transparent transition-opacity duration-300 ${
                      isLinkActive("/alerts")
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  ></div>
                </button>
                <Link
                  href="/pricing"
                  className={`group relative rounded-md px-3 py-2 font-medium transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/10 hover:text-white ${
                    isLinkActive("/pricing")
                      ? "scale-105 bg-white/10 text-white"
                      : ""
                  }`}
                >
                  <span className="relative z-10">Pricing</span>
                  <div
                    className={`absolute inset-0 rounded-md bg-gradient-to-r from-transparent via-white/5 to-transparent transition-opacity duration-300 ${
                      isLinkActive("/pricing")
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  ></div>
                </Link>
                <Link
                  href="/contact"
                  className={`group relative rounded-md px-3 py-2 font-medium transition-all duration-300 ease-in-out hover:scale-105 hover:bg-white/10 hover:text-white ${
                    isLinkActive("/contact")
                      ? "scale-105 bg-white/10 text-white"
                      : ""
                  }`}
                >
                  <span className="relative z-10">Contact</span>
                  <div
                    className={`absolute inset-0 rounded-md bg-gradient-to-r from-transparent via-white/5 to-transparent transition-opacity duration-300 ${
                      isLinkActive("/contact")
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  ></div>
                </Link>
                <Link
                  href="/settings"
                  className="btn group relative bg-[#E18B2C] transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#E18B2C]/90 hover:shadow-lg hover:shadow-[#E18B2C]/30"
                >
                  <span className="relative z-10">App</span>
                  <div className="absolute inset-0 rounded-[43px] bg-gradient-to-r from-[#E18B2C]/20 via-white/10 to-[#E18B2C]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                </Link>
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleMobileMenu();
                }}
                className="group relative inline-flex cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-3 transition-all duration-300 ease-out hover:bg-white/10 focus:outline-none"
                type="button"
                aria-label={
                  isMobileMenuOpen ? "Close main menu" : "Open main menu"
                }
                style={{
                  zIndex: 999999,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  width: "48px",
                  height: "48px",
                  touchAction: "manipulation",
                }}
              >
                <span className="sr-only">
                  {isMobileMenuOpen ? "Close main menu" : "Open main menu"}
                </span>
                <div className="relative h-6 w-6 transform transition-all duration-500 ease-in-out">
                  <div
                    className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                      isMobileMenuOpen
                        ? "scale-75 rotate-180 opacity-0"
                        : "scale-100 rotate-0 opacity-100"
                    }`}
                  >
                    <HamburgerIcon />
                  </div>
                  <div
                    className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                      isMobileMenuOpen
                        ? "scale-100 rotate-0 opacity-100"
                        : "scale-75 -rotate-180 opacity-0"
                    }`}
                  >
                    <SmartImage
                      src="/close.svg"
                      alt="Close menu"
                      width={20}
                      height={20}
                      loadingStrategy="lazy"
                      imageType="icon"
                      className="h-5 w-5 text-white"
                    />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[10000] transition-all duration-500 ease-out md:hidden ${
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        style={{
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          position: "fixed",
        }}
      >
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleMobileMenu();
          }}
          className="fixed top-6 right-6 z-[10010] flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-all duration-300 ease-out hover:bg-white/20 focus:outline-none"
          style={{
            zIndex: 10010,
            touchAction: "manipulation",
          }}
          aria-label="Close main menu"
        >
          <SmartImage
            src="/close.svg"
            alt="Close menu"
            width={24}
            height={24}
            loadingStrategy="lazy"
            imageType="icon"
            className="h-6 w-6 text-white"
          />
        </button>

        <div
          className={`fixed inset-0 bg-black/80 transition-all duration-300 ease-out ${
            isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
          }`}
          style={{
            backdropFilter: isMobileMenuOpen ? "blur(12px)" : "blur(0px)",
            WebkitBackdropFilter: isMobileMenuOpen ? "blur(12px)" : "blur(0px)",
            zIndex: 10001,
          }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsMobileMenuOpen(false);
          }}
        />

        <div
          className={`absolute top-[90px] right-0 left-0 overflow-hidden shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
            isMobileMenuOpen
              ? "visible max-h-[100svh] opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
          style={{
            zIndex: 10002,
            backgroundColor: "rgba(30, 41, 59, 0.95)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            touchAction: "none",
          }}
          onTouchMove={(e) => {
            e.preventDefault();
          }}
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <div className="container mx-auto">
            <div className="flex flex-col text-white">
              <div className="space-y-2 py-6">
                <button
                  onClick={handleAlertsClick}
                  className={`group flex w-full transform cursor-pointer items-center justify-between rounded-lg border-b border-white/10 px-2 py-4 text-left transition-all duration-500 ease-out hover:translate-x-2 hover:bg-white/5 hover:text-[#E18B2C] ${
                    isLinkActive("/alerts") ? "text-[#E18B2C]" : ""
                  } ${
                    isMobileMenuOpen
                      ? "translate-x-0 opacity-100 delay-200"
                      : "-translate-x-8 opacity-0"
                  }`}
                >
                  <span
                    className={`cursor-pointer text-xl font-medium ${isLinkActive("/alerts") ? "text-[#E18B2C]" : ""}`}
                  >
                    Alerts
                  </span>
                  <div className="transition-all duration-300 ease-out group-hover:translate-x-2 group-hover:scale-110">
                    <ArrowIcon />
                  </div>
                </button>

                <Link
                  href="/pricing"
                  className={`group flex transform items-center justify-between rounded-lg border-b border-white/10 px-2 py-4 transition-all duration-500 ease-out hover:translate-x-2 hover:bg-white/5 hover:text-[#E18B2C] ${
                    isLinkActive("/pricing") ? "text-[#E18B2C]" : ""
                  } ${
                    isMobileMenuOpen
                      ? "translate-x-0 opacity-100 delay-300"
                      : "-translate-x-8 opacity-0"
                  }`}
                  onClick={toggleMobileMenu}
                >
                  <span
                    className={`text-xl font-medium ${isLinkActive("/pricing") ? "text-[#E18B2C]" : ""}`}
                  >
                    Pricing
                  </span>
                  <div className="transition-all duration-300 ease-out group-hover:translate-x-2 group-hover:scale-110">
                    <ArrowIcon />
                  </div>
                </Link>

                <Link
                  href="/contact"
                  className={`group flex transform items-center justify-between rounded-lg border-b border-white/10 px-2 py-4 transition-all duration-500 ease-out hover:translate-x-2 hover:bg-white/5 hover:text-[#E18B2C] ${
                    isLinkActive("/contact") ? "text-[#E18B2C]" : ""
                  } ${
                    isMobileMenuOpen
                      ? "translate-x-0 opacity-100 delay-[400ms]"
                      : "-translate-x-8 opacity-0"
                  }`}
                  onClick={toggleMobileMenu}
                >
                  <span
                    className={`text-xl font-medium ${isLinkActive("/contact") ? "text-[#E18B2C]" : ""}`}
                  >
                    Contact
                  </span>
                  <div className="transition-all duration-300 ease-out group-hover:translate-x-2 group-hover:scale-110">
                    <ArrowIcon />
                  </div>
                </Link>

                {isSignedIn ? (
                  <Link
                    href="/settings"
                    className={`group flex transform items-center justify-between rounded-lg border-b border-white/10 px-2 py-4 transition-all duration-500 ease-out hover:translate-x-2 hover:bg-white/5 hover:text-[#E18B2C] ${
                      isLinkActive("/settings") ? "text-[#E18B2C]" : ""
                    } ${
                      isMobileMenuOpen
                        ? "translate-x-0 opacity-100 delay-[500ms]"
                        : "-translate-x-8 opacity-0"
                    }`}
                    onClick={toggleMobileMenu}
                  >
                    <span
                      className={`text-xl font-medium ${isLinkActive("/settings") ? "text-[#E18B2C]" : ""}`}
                    >
                      My Account
                    </span>
                    <div className="transition-all duration-300 ease-out group-hover:translate-x-2 group-hover:scale-110">
                      <ArrowIcon />
                    </div>
                  </Link>
                ) : (
                  <Link
                    href="/Log-in"
                    className={`group flex transform items-center justify-between rounded-lg border-b border-white/10 px-2 py-4 transition-all duration-500 ease-out hover:translate-x-2 hover:bg-white/5 hover:text-[#E18B2C] ${
                      isMobileMenuOpen
                        ? "translate-x-0 opacity-100 delay-[500ms]"
                        : "-translate-x-8 opacity-0"
                    }`}
                    onClick={toggleMobileMenu}
                  >
                    <span className="text-xl font-medium">Login</span>
                    <div className="transition-all duration-300 ease-out group-hover:translate-x-2 group-hover:scale-110">
                      <ArrowIcon />
                    </div>
                  </Link>
                )}

                <div
                  className={`flex transform gap-3 px-2 py-6 transition-all duration-500 ease-in-out ${
                    isMobileMenuOpen
                      ? "translate-y-0 opacity-100 delay-[600ms]"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  <button
                    onClick={handleAppleClick}
                    className={`group flex flex-1 transform items-center justify-center gap-2 rounded-full bg-[#FF9400] px-3 py-2 text-center font-medium text-white shadow-md transition-all duration-300 ease-in-out hover:scale-[1.03] hover:bg-[#FF9400]/90 hover:shadow-lg active:scale-[0.98] ${
                      isMobileMenuOpen
                        ? "scale-100 opacity-100 delay-[700ms]"
                        : "scale-95 opacity-0"
                    }`}
                  >
                    <SmartImage
                      src="/apple-logo.svg"
                      alt="Apple Logo"
                      width={25}
                      height={25}
                      loadingStrategy="lazy"
                      imageType="logo"
                      className="transform transition-all duration-300 ease-out group-hover:scale-110"
                    />

                    <span
                      className="transform text-sm font-semibold transition-all duration-300 ease-out group-hover:translate-x-0.5 md:text-base"
                      style={{ textShadow: "1px 3px 3px rgba(0, 0, 0, 0.9)" }}
                    >
                      Get the app
                    </span>
                  </button>

                  <button
                    onClick={handleAndroidClick}
                    className={`group flex flex-1 transform items-center justify-center gap-2 rounded-full bg-[#FF9400] px-3 py-2 text-center font-medium text-white shadow-md transition-all duration-300 ease-in-out hover:scale-[1.03] hover:bg-[#FF9400]/90 hover:shadow-lg active:scale-[0.98] ${
                      isMobileMenuOpen
                        ? "scale-100 opacity-100 delay-[750ms]"
                        : "scale-95 opacity-0"
                    }`}
                  >
                    <SmartImage
                      src="/android-logo.svg"
                      alt="Android Logo"
                      width={40}
                      height={40}
                      loadingStrategy="lazy"
                      imageType="logo"
                      className="transform transition-all duration-300 ease-out group-hover:scale-110"
                    />

                    <span
                      className="transform text-sm font-semibold transition-all duration-300 ease-out group-hover:translate-x-0.5 md:text-base"
                      style={{ textShadow: "1px 3px 3px rgba(0, 0, 0, 0.9)" }}
                    >
                      Install App
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AppleAppModal
        isOpen={isAppleModalOpen}
        onClose={() => setIsAppleModalOpen(false)}
      />
    </div>
  );
};

export default Navbar;
