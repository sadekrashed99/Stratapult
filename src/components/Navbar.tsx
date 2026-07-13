import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  Zap,
  Droplets,
  HardHat,
  Flame,
  Home,
  Brush,
  Leaf,
  Grid,
} from "lucide-react";
import MagneticButton from "./MagneticButton";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onOpenBooking: () => void;
}

export default function Navbar({ darkMode, setDarkMode, onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const megaTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    };
  }, []);

  const handleMouseEnterSystems = () => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    setIsMegaOpen(true);
  };

  const handleMouseLeaveSystems = () => {
    megaTimeoutRef.current = setTimeout(() => {
      setIsMegaOpen(false);
    }, 200);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setIsMegaOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const systems = [
    { name: "FluxOS", trade: "Emergency Electricians", icon: Zap, href: "https://flux-os-cyan.vercel.app", isLive: true },
    { name: "AquaOS", trade: "Plumbers & Water Specialists", icon: Droplets, href: "#", isLive: false },
    { name: "BuildOS", trade: "Builders & Renovators", icon: HardHat, href: "#", isLive: false },
    { name: "ThermoOS", trade: "Heating, Cooling & HVAC", icon: Flame, href: "#", isLive: false },
    { name: "RoofOS", trade: "Roofers & Cladding", icon: Home, href: "#", isLive: false },
    { name: "CoatOS", trade: "Painters & Decorators", icon: Brush, href: "#", isLive: false },
    { name: "GroundOS", trade: "Landscapers & Gardeners", icon: Leaf, href: "#", isLive: false },
    { name: "TileOS", trade: "Tilers & Floor Layers", icon: Grid, href: "#", isLive: false },
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 ${
          scrolled || isMegaOpen
            ? "bg-[#F5F2EC]/92 dark:bg-[#141412]/92 backdrop-blur-md border-b border-[#1C1C1A]/10 dark:border-[#2E2E2C]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1280px] h-full mx-auto px-6 flex items-center justify-between">
          {/* Logo / Wordmark Left */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, "#")}
            className="font-sans font-extrabold text-[20px] tracking-[0.12em] text-[#1C1C1A] dark:text-[#F5F2EC] flex items-center gap-0.5 select-none"
          >
            STRATAPULT
            <sup className="text-[#1A9080] font-bold text-[0.6em] relative -top-1">OS</sup>
          </a>

          {/* Desktop Navigation Center */}
          <div className="hidden md:flex items-center gap-[40px] h-full">
            <div
              className="relative h-full flex items-center"
              onMouseEnter={handleMouseEnterSystems}
              onMouseLeave={handleMouseLeaveSystems}
            >
              <button className="font-sans font-semibold text-[14px] text-[#1C1C1A] dark:text-[#F5F2EC] hover:text-[#1A9080] transition-colors duration-200 inline-flex items-center gap-1 cursor-pointer">
                Systems <ChevronDown size={14} className="text-[#1A9080]" />
              </button>

              {/* Mega Menu Indicator Sliding Underline */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#1A9080] scale-x-0 transition-transform duration-200 origin-left hover:scale-x-100" />
            </div>

            <a
              href="#results"
              onClick={(e) => handleLinkClick(e, "#results")}
              className="font-sans font-semibold text-[14px] text-[#6B6B68] dark:text-[#9CA3AF] hover:text-[#1A9080] transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#1A9080] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
            >
              Results
            </a>

            <a
              href="#how-it-works"
              onClick={(e) => handleLinkClick(e, "#how-it-works")}
              className="font-sans font-semibold text-[14px] text-[#6B6B68] dark:text-[#9CA3AF] hover:text-[#1A9080] transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#1A9080] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
            >
              How It Works
            </a>

            <a
              href="#pricing"
              onClick={(e) => handleLinkClick(e, "#pricing")}
              className="font-sans font-semibold text-[14px] text-[#6B6B68] dark:text-[#9CA3AF] hover:text-[#1A9080] transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#1A9080] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
            >
              Pricing
            </a>
          </div>

          {/* Desktop Theme Toggle + Book Strategy Call Right */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-[#1C1C1A]/5 dark:hover:bg-white/5 text-[#6B6B68] dark:text-[#9CA3AF] hover:text-[#E8622A] transition-colors duration-200 focus:outline-none cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <MagneticButton
              onClick={onOpenBooking}
              className="bg-[#E8622A] text-[#F5F2EC] font-sans font-bold text-[14px] px-6 py-[12px] rounded-full hover:scale-[1.04] hover:shadow-[0_8px_24px_rgba(232,98,42,0.35)] transition-all duration-300 cursor-none"
            >
              Book a Strategy Call
            </MagneticButton>
          </div>

          {/* Mobile Right: Hamburger button + Dark Mode button */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-[#6B6B68] dark:text-[#9CA3AF] hover:text-[#E8622A] transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={toggleMobileMenu}
              className="p-2 text-[#1C1C1A] dark:text-[#F5F2EC] hover:text-[#1A9080] transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* DESKTOP MEGA MENU PANEL */}
        {/* ========================================================= */}
        <div
          onMouseEnter={handleMouseEnterSystems}
          onMouseLeave={handleMouseLeaveSystems}
          style={{ pointerEvents: isMegaOpen ? "auto" : "none" }}
          className={`hidden md:block fixed left-0 w-full top-[72px] bg-[#F5F2EC] dark:bg-[#141412] border-t-2 border-[#1A9080] border-b border-[#1C1C1A]/10 dark:border-[#2E2E2C] shadow-[0_24px_48px_rgba(28,28,26,0.12)] z-40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isMegaOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-2"
          }`}
        >
          <div className="max-w-[1280px] mx-auto px-6 py-10 grid grid-cols-12 gap-8 text-left">
            {/* COLUMN 1 [45%] — OS SYSTEMS LIST */}
            <div className="col-span-5 border-r border-[#1C1C1A]/10 dark:border-[#2E2E2C] pr-6">
              <span className="font-sans font-bold text-[11px] text-[#1C1C1A]/45 dark:text-[#F5F2EC]/45 uppercase tracking-[0.15em] block mb-4">
                OUR SYSTEMS
              </span>

              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {systems.map((sys, idx) => {
                  const SysIcon = sys.icon;
                  return (
                    <a
                      key={sys.name}
                      href={sys.href}
                      target={sys.isLive ? "_blank" : undefined}
                      rel={sys.isLive ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-3 p-2.5 rounded-lg border-l-3 border-transparent hover:border-[#1A9080] hover:bg-[#1A9080]/5 dark:hover:bg-[#1A9080]/10 hover:translate-x-1 transition-all duration-200 text-left"
                    >
                      <div className="w-8 h-8 rounded-md bg-[#1A9080]/10 flex items-center justify-center text-[#1A9080] shrink-0">
                        <SysIcon size={16} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-sans font-bold text-[13px] text-[#1C1C1A] dark:text-[#F5F2EC]">
                            {sys.name}
                          </span>
                          {!sys.isLive && (
                            <span className="opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-200 bg-[#C9A96E]/25 text-[#C9A96E] text-[9px] font-sans font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                              Soon
                            </span>
                          )}
                        </div>
                        <p className="font-sans text-[11px] text-[#1C1C1A]/55 dark:text-[#F5F2EC]/55 truncate">
                          {sys.trade}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* COLUMN 2 [25%] — FEATURED OS CARD (FluxOS) */}
            <div className="col-span-3">
              <span className="font-sans font-bold text-[11px] text-[#1C1C1A]/45 dark:text-[#F5F2EC]/45 uppercase tracking-[0.15em] block mb-4">
                FEATURED SYSTEM
              </span>

              <div className="border border-[#C9A96E]/30 rounded-xl overflow-hidden bg-white dark:bg-[#1C1C1A] shadow-sm flex flex-col h-full">
                {/* Image */}
                <div className="h-[120px] relative overflow-hidden bg-[#0D1B2A]">
                  <img
                    src="https://storage.googleapis.com/crm-conversations-ai-production/ask-ai-images/1783932100460/9fa4bcce-6f7c-4435-8731-b105822d2842.png"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    alt="FluxOS Thumbnail"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#1A9080] animate-pulse" />
                    <span className="font-sans font-bold text-[10px] text-[#1A9080] tracking-widest uppercase">
                      LIVE
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <h4 className="font-serif font-bold text-[18px] text-[#1C1C1A] dark:text-[#F5F2EC] leading-tight">
                      FluxOS
                    </h4>
                    <p className="font-sans text-[12px] text-[#1C1C1A]/65 dark:text-[#F5F2EC]/65 mt-1 leading-snug">
                      Emergency Electricians &mdash; Melbourne
                    </p>
                    <div className="mt-2.5 font-sans font-bold text-[12px] text-[#1A9080]">
                      43 qualified leads in 30 days
                    </div>
                  </div>

                  <a
                    href="https://flux-os-cyan.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1 mt-4 font-sans font-bold text-[12px] text-[#E8622A] hover:text-[#ff763d] transition-colors"
                  >
                    View live system <span className="group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
                  </a>
                </div>
              </div>
            </div>

            {/* COLUMN 3 [18%] — RESULTS CALLOUT */}
            <div className="col-span-2 border-l border-[#C9A96E]/30 pl-6 flex flex-col justify-between h-full">
              <div>
                <span className="font-sans font-bold text-[11px] text-[#1C1C1A]/45 dark:text-[#F5F2EC]/45 uppercase tracking-[0.15em] block mb-2">
                  LATEST RESULT
                </span>
                <div className="font-serif font-bold text-[40px] text-[#1A9080] leading-none my-1">
                  $127K
                </div>
                <p className="font-sans text-[12px] text-[#1C1C1A]/60 dark:text-[#F5F2EC]/60 leading-normal max-w-[140px]">
                  in qualified trade leads generated in 2025
                </p>
              </div>

              <div className="w-10 h-[1px] bg-[#C9A96E]/40 my-3" />

              <div>
                <div className="font-sans font-extrabold text-[16px] text-[#1C1C1A] dark:text-[#F5F2EC]">
                  4.9★
                </div>
                <div className="font-sans text-[11px] text-[#1C1C1A]/55 dark:text-[#F5F2EC]/55">
                  avg. client rating
                </div>
              </div>
            </div>

            {/* COLUMN 4 [12%] — CTA PANEL */}
            <div className="col-span-2 bg-[#1C1C1A] text-[#F5F2EC] rounded-xl p-5 flex flex-col justify-between h-full shadow-sm text-center">
              <div>
                <span className="font-sans text-[12px] text-[#F5F2EC]/65 block mb-1">
                  Ready to build?
                </span>
                <h4 className="font-serif font-bold text-[22px] text-white leading-tight">
                  Let's Talk
                </h4>
              </div>

              <button
                onClick={onOpenBooking}
                className="mt-4 w-full bg-[#E8622A] hover:bg-[#ff763d] text-white font-sans font-bold text-[12px] py-3 px-2 rounded-full transition-all duration-300 hover:scale-[1.03] shadow-md shadow-[#E8622A]/10 cursor-none"
              >
                Book Call
              </button>

              <a
                href="#results"
                onClick={(e) => handleLinkClick(e, "#results")}
                className="font-sans font-bold text-[11px] text-[#1A9080] hover:text-[#E8622A] block text-center mt-3 transition-colors"
              >
                See all results &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Backdrop overlay */}
        {isMegaOpen && (
          <div
            className="hidden md:block fixed inset-0 top-[72px] bg-[#1C1C1A]/30 z-30 backdrop-blur-xs transition-opacity duration-300 !pointer-events-none"
            style={{ pointerEvents: "none" }}
          />
        )}
      </nav>

      {/* ========================================================= */}
      {/* MOBILE MEGA MENU DRAWER */}
      {/* ========================================================= */}
      <div
        id="mobile-overlay"
        className={`fixed inset-0 z-50 bg-[#F5F2EC] dark:bg-[#141412] flex flex-col justify-between p-6 transition-transform duration-500 ease-out md:hidden overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top bar with close button */}
        <div className="flex justify-between items-center h-[72px] w-full px-2">
          <span className="font-sans font-extrabold text-[20px] tracking-[0.12em] text-[#1C1C1A] dark:text-[#F5F2EC]">
            STRATAPULT<sup className="text-[#1A9080] font-bold text-[0.6em] relative -top-1">OS</sup>
          </span>
          <button
            onClick={toggleMobileMenu}
            className="p-2 text-[#1C1C1A] dark:text-[#F5F2EC] hover:text-[#E8622A] transition-colors"
            aria-label="Close navigation menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Center Scrollable Area */}
        <div className="flex flex-col gap-6 my-auto py-8">
          {/* Main Links */}
          <div className="flex flex-col gap-5 text-center">
            <a
              href="#results"
              onClick={(e) => handleLinkClick(e, "#results")}
              className="font-serif font-bold text-3xl text-[#1C1C1A] dark:text-[#F5F2EC] hover:text-[#1A9080] transition-colors"
            >
              Results
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => handleLinkClick(e, "#how-it-works")}
              className="font-serif font-bold text-3xl text-[#1C1C1A] dark:text-[#F5F2EC] hover:text-[#1A9080] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#pricing"
              onClick={(e) => handleLinkClick(e, "#pricing")}
              className="font-serif font-bold text-3xl text-[#1C1C1A] dark:text-[#F5F2EC] hover:text-[#1A9080] transition-colors"
            >
              Pricing
            </a>
          </div>

          <div className="h-[1px] bg-[#1C1C1A]/10 dark:bg-[#2E2E2C] w-24 mx-auto my-2" />

          {/* Quick list of Systems */}
          <div className="text-center">
            <span className="font-sans font-bold text-[10px] text-[#1C1C1A]/40 dark:text-[#F5F2EC]/40 uppercase tracking-widest block mb-3">
              AVAILABLE OPERATING SYSTEMS
            </span>
            <div className="flex flex-wrap justify-center gap-2 max-w-sm mx-auto">
              <a
                href="https://flux-os-cyan.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1A9080]/10 text-[#1A9080] font-sans font-bold text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5"
              >
                <Zap size={12} /> FluxOS <span className="w-1.5 h-1.5 rounded-full bg-[#1A9080] animate-pulse" />
              </a>
              <span className="bg-[#1C1C1A]/5 dark:bg-white/5 text-[#1C1C1A]/60 dark:text-[#F5F2EC]/60 font-sans font-medium text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <Droplets size={12} /> AquaOS
              </span>
              <span className="bg-[#1C1C1A]/5 dark:bg-white/5 text-[#1C1C1A]/60 dark:text-[#F5F2EC]/60 font-sans font-medium text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <HardHat size={12} /> BuildOS
              </span>
              <span className="bg-[#1C1C1A]/5 dark:bg-white/5 text-[#1C1C1A]/60 dark:text-[#F5F2EC]/60 font-sans font-medium text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <Flame size={12} /> ThermoOS
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Booking & Theme Selector */}
        <div className="flex flex-col gap-4 w-full max-w-sm mx-auto mb-4 text-center">
          <button
            onClick={() => {
              toggleMobileMenu();
              onOpenBooking();
            }}
            className="w-full bg-[#E8622A] text-white font-sans font-bold py-4 rounded-full hover:bg-[#ff763d] transition-colors"
          >
            Book Strategy Call
          </button>
          <span className="text-xs text-[#6B6B68] dark:text-[#9CA3AF] font-sans block">
            hello@stratapult.com.au
          </span>
        </div>
      </div>
    </>
  );
}


