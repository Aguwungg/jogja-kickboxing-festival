"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Ticket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { jkbfLinks } from "@/lib/event-config";
import { useEventPhase } from "@/lib/use-event-phase";

interface NavItem {
  name: string;
  href: string;
  external?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { name: "HOME", href: "/" },
  { name: "TIKET", href: jkbfLinks.ticketsArtatix, external: true },
  { name: "KEJUARAAN", href: "/championship" },
  { name: "VENUE", href: "/venue" },
  { name: "EVENT GUIDE", href: "/event-guide" },
  { name: "TENTANG", href: "/tentang" },
  { name: "KONTAK", href: "/kontak" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { fighterRegistrationOpen, presale1Open } = useEventPhase();

  const mobileMenuOpen = openForPath === pathname;
  const closeMobileMenu = () => setOpenForPath(null);
  const toggleMobileMenu = () =>
    setOpenForPath((prev) => (prev === pathname ? null : pathname));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handleResize = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setOpenForPath(null);
      }
    };
    mq.addEventListener("change", handleResize);
    return () => mq.removeEventListener("change", handleResize);
  }, []);

  // Close on Escape and manage body scroll lock safely
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenForPath(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isActive = (item: NavItem) => {
    if (item.external) return false;
    if (item.href === "/") return pathname === "/";
    if (item.href.startsWith("/#")) return false;
    return (
      pathname.startsWith(item.href.split("#")[0]) &&
      item.href.split("#")[0] !== "/"
    );
  };

  const primaryCtaHref = fighterRegistrationOpen
    ? jkbfLinks.fighterRegistration
    : jkbfLinks.ticketsArtatix;

  const primaryCtaLabel = fighterRegistrationOpen
    ? "DAFTAR FIGHTER"
    : presale1Open
      ? "BELI TIKET PRESALE 1"
      : "BELI TIKET RESMI";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/88 backdrop-blur-2xl border-b border-white/[0.08] py-2.5 shadow-2xl"
          : "bg-black/75 backdrop-blur-xl border-b border-white/[0.06] py-3 sm:py-3.5"
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#D91F2C] focus:text-white focus:font-technical focus:text-xs focus:font-bold focus:uppercase focus:rounded-xs"
      >
        Lewati ke konten utama
      </a>

      <div
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between"
        ref={navRef}
      >
        {/* Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 sm:gap-4 group z-50 select-none shrink-0"
          aria-label="Jogja Kickboxing Festival — Halaman Utama"
        >
          <div className="relative h-9 sm:h-10 w-20 sm:w-24 transition-transform duration-200 group-hover:scale-[1.02]">
            <Image
              src="/JKBF Kickboxing Festival Emblem 1.png"
              alt="Jogja Kickboxing Festival Official Logo"
              fill
              priority
              className="object-contain object-left"
              sizes="(max-width: 640px) 90px, 120px"
            />
          </div>
          <div className="hidden xl:flex flex-col border-l border-white/10 pl-3 leading-none justify-center">
            <span className="font-technical text-[9px] uppercase tracking-[0.2em] text-[#D91F2C] font-bold">
              PENGPROV KBI DIY
            </span>
            <span className="font-technical text-[9px] uppercase tracking-[0.12em] text-[#86868B] mt-0.5">
              #JOGJAPUNYANYALI
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-7"
          aria-label="Navigasi Utama"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            if (item.external) {
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-technical text-[13px] tracking-[0.1em] py-1.5 text-[#EF3340] hover:text-white font-bold inline-flex items-center gap-1 transition-colors"
                >
                  <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{item.name}</span>
                </a>
              );
            }
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`font-technical text-[13px] tracking-[0.1em] transition-all py-1.5 relative ${
                  active
                    ? "text-[#F5F5F7] font-bold"
                    : "text-[#86868B] hover:text-[#F5F5F7]"
                }`}
              >
                {item.name}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D91F2C] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right side — Primary CTA + Mobile toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Desktop Primary CTA */}
          <a
            href={primaryCtaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex font-display text-[13px] xl:text-[14px] tracking-wider text-white bg-[#D91F2C] hover:bg-[#B81521] active:scale-95 px-5 py-2 xl:px-6 xl:py-2.5 rounded-xs transition-all items-center gap-1.5 shadow-[0_0_15px_rgba(217,31,44,0.35)] font-bold"
          >
            <span>{primaryCtaLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          {/* Mobile Quick Ticket Button */}
          <a
            href={jkbfLinks.ticketsArtatix}
            target="_blank"
            rel="noopener noreferrer"
            className="lg:hidden inline-flex items-center gap-1 px-3 py-1.5 bg-[#D91F2C] hover:bg-[#B81521] text-white font-display text-xs tracking-wider uppercase rounded-xs shadow-[0_0_12px_rgba(217,31,44,0.35)] font-bold"
          >
            <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
            <span>TIKET</span>
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-[#F5F5F7] hover:text-[#D91F2C] border border-white/10 bg-[#111114] rounded-xs transition-colors focus-visible:ring-2 focus-visible:ring-[#D91F2C]"
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu Navigasi Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden border-b border-white/10 bg-black/95 backdrop-blur-2xl max-h-[85dvh] overflow-y-auto"
          >
            <div className="px-5 py-6 space-y-3">
              {/* Identity bar */}
              <div className="flex items-center justify-between pb-4 mb-2 border-b border-white/10">
                <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#86868B]">
                  JOGJA KICKBOXING FESTIVAL
                </span>
                <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#D91F2C] font-bold">
                  JKBF 2026
                </span>
              </div>

              {/* Nav links */}
              {NAV_ITEMS.map((item) => {
                const active = isActive(item);
                if (item.external) {
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-between py-3 px-1 font-display text-xl tracking-wider border-b border-white/5 text-[#EF3340] hover:text-white transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Ticket className="w-4 h-4" aria-hidden="true" />
                        {presale1Open ? "TIKET PRESALE 1 (ARTATIX)" : "BELI TIKET RESMI (ARTATIX)"}
                      </span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMobileMenu}
                    className={`flex items-center justify-between py-3 px-1 font-display text-xl tracking-wider border-b border-white/5 transition-colors ${
                      active
                        ? "text-[#D91F2C]"
                        : "text-[#F5F5F7] hover:text-[#D91F2C]"
                    }`}
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#86868B]" aria-hidden="true" />
                  </Link>
                );
              })}

              {/* Action Buttons in Mobile Drawer */}
              <div className="pt-2 space-y-2.5">
                <a
                  href={jkbfLinks.ticketsArtatix}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="w-full text-center py-3.5 bg-[#D91F2C] text-white font-display text-base tracking-wider uppercase transition-colors hover:bg-[#B81521] shadow-[0_0_20px_rgba(217,31,44,0.4)] font-bold inline-flex items-center justify-center gap-2 rounded-xs"
                >
                  <Ticket className="w-4 h-4" aria-hidden="true" />
                  <span>{presale1Open ? "BELI TIKET PRESALE 1 (ARTATIX)" : "BELI TIKET DI ARTATIX"}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {fighterRegistrationOpen && (
                  <a
                    href={jkbfLinks.fighterRegistration}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                    className="w-full text-center py-3 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-display text-base tracking-wider uppercase transition-colors font-bold inline-flex items-center justify-center gap-2 rounded-xs"
                  >
                    <span>DAFTAR FIGHTER (S/D 30 NOV)</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* Campaign line */}
              <div className="pt-3 border-t border-white/10 text-center space-y-1">
                <span className="font-technical text-[10px] uppercase tracking-[0.25em] text-[#D91F2C] font-bold block">
                  #JOGJAPUNYANYALI
                </span>
                <p className="font-technical text-[10px] uppercase tracking-wider text-[#F5F5F7]">
                  19–20 DESEMBER 2026 • GOR NUSANTARA UGM
                </p>
                <p className="font-display text-xs text-[#77716D] tracking-wider">
                  RISE • FIGHT • CONQUER
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
