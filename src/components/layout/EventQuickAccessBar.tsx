"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MapPin, Compass, Ticket, Trophy, ArrowUpRight } from "lucide-react";
import { jkbfLinks } from "@/lib/event-config";
import { useEventPhase } from "@/lib/use-event-phase";

export default function EventQuickAccessBar() {
  const pathname = usePathname();
  const { fighterRegistrationOpen, presale1Open } = useEventPhase();

  const navItems = fighterRegistrationOpen
    ? [
        { label: "Home", href: "/", icon: Home, external: false },
        { label: "Venue", href: "/venue", icon: MapPin, external: false },
        { label: "Guide", href: "/event-guide", icon: Compass, external: false },
        { label: "Tiket", href: jkbfLinks.ticketsArtatix, icon: Ticket, external: true },
      ]
    : [
        { label: "Home", href: "/", icon: Home, external: false },
        { label: "Kejuaraan", href: "/championship", icon: Trophy, external: false },
        { label: "Venue", href: "/venue", icon: MapPin, external: false },
        { label: "Guide", href: "/event-guide", icon: Compass, external: false },
      ];

  return (
    <nav
      aria-label="Navigasi Cepat Hari Acara"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-black/92 backdrop-blur-xl border-t border-white/10 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] shadow-[0_-10px_30px_rgba(0,0,0,0.8)]"
    >
      <div className="flex items-center justify-between max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            !item.external &&
            (item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href));

          if (item.external) {
            return (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex flex-col items-center justify-center py-1 transition-colors select-none text-[#EF3340] hover:text-white"
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span className="font-technical text-[9px] uppercase tracking-wider font-bold mt-1">
                  {item.label}
                </span>
              </a>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex-1 flex flex-col items-center justify-center py-1 transition-colors select-none ${
                isActive
                  ? "text-white font-bold"
                  : "text-[#86868B] hover:text-[#F5F5F7]"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -top-2 w-6 h-[2px] bg-[#D91F2C] rounded-full"
                />
              )}
              <Icon
                className={`w-4 h-4 ${isActive ? "text-[#D91F2C]" : ""}`}
                aria-hidden="true"
              />
              <span className="font-technical text-[9px] uppercase tracking-wider font-bold mt-1">
                {item.label}
              </span>
            </Link>
          );
        })}

        {/* Primary Right Action: Fighter Registration while open, Tickets after Nov 30 */}
        <a
          href={
            fighterRegistrationOpen
              ? jkbfLinks.fighterRegistration
              : jkbfLinks.ticketsArtatix
          }
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-1.5 px-1 text-white bg-[#D91F2C] hover:bg-[#B81521] rounded-xs transition-colors shadow-[0_0_12px_rgba(217,31,44,0.4)] ml-1"
        >
          <div className="flex items-center gap-0.5">
            <span className="font-display text-[10px] uppercase tracking-wider font-bold">
              {fighterRegistrationOpen ? "DAFTAR" : "BELI TIKET"}
            </span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </div>
          <span className="font-technical text-[8px] uppercase tracking-tighter text-white/85">
            {fighterRegistrationOpen
              ? "FIGHTER"
              : presale1Open
                ? "PRESALE 1"
                : "ARTATIX"}
          </span>
        </a>
      </div>
    </nav>
  );
}
