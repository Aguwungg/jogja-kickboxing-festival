"use client";

import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { EVENT_CONFIG } from "@/lib/event-config";
import { useEventPhase } from "@/lib/use-event-phase";

export default function CoordinatorsGrid() {
  const { fighterRegistrationOpen } = useEventPhase();

  const visibleCoordinators = EVENT_CONFIG.contact.coordinators.filter(
    (c) => !c.requiresRegistrationOpen || fighterRegistrationOpen
  );

  const gridColsClass =
    visibleCoordinators.length >= 3
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <div className={`grid ${gridColsClass} gap-5 sm:gap-6`}>
      {visibleCoordinators.map((coord, idx) => (
        <div
          key={coord.id}
          className="p-6 sm:p-8 bg-[#111114] border border-white/10 hover:border-[#D91F2C] rounded-sm transition-all duration-300 shadow-xl flex flex-col justify-between gap-6"
        >
          <div className="space-y-3">
            <span
              className={`inline-flex px-2.5 py-1 rounded-xs text-[10px] font-technical uppercase font-bold tracking-wider border ${
                idx === 0
                  ? "bg-[#D91F2C]/15 border-[#D91F2C]/40 text-[#EF3340]"
                  : "bg-white/[0.06] border-white/15 text-[#F5F5F7]"
              }`}
            >
              {coord.badge}
            </span>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-white">
                {coord.name}
              </h3>
              <p className="font-technical text-xs uppercase text-[#86868B] tracking-wider mt-0.5">
                {coord.role} • {coord.phoneDisplay}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#A1A1A6] font-sans leading-relaxed">
              {coord.description}
            </p>
          </div>

          <a
            href={coord.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-3.5 px-5 active:scale-[0.98] font-display text-sm sm:text-base tracking-wider uppercase transition-all inline-flex items-center justify-center gap-2 rounded-xs ${
              idx === 0
                ? "bg-[#D91F2C] hover:bg-[#B81521] text-white shadow-[0_0_20px_rgba(217,31,44,0.35)]"
                : "bg-white/[0.07] hover:bg-[#D91F2C] border border-white/15 hover:border-[#D91F2C] text-white"
            }`}
            aria-label={`${coord.ctaLabel} (${coord.name} via WhatsApp)`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{coord.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      ))}
    </div>
  );
}
