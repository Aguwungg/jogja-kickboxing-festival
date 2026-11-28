"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Ticket,
  Calendar,
  Sparkles,
  MessageCircle,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { jkbfLinks, ticketConfig } from "@/lib/event-config";
import { useEventPhase } from "@/lib/use-event-phase";

type DayFilter = "ALL" | "DAY 1" | "DAY 2";

export default function PresaleTicketSection() {
  const [selectedDay, setSelectedDay] = useState<DayFilter>("ALL");
  const { presale1Open } = useEventPhase();

  const filteredTiers = ticketConfig.tiers.filter(
    (tier) => selectedDay === "ALL" || tier.dayLabel === selectedDay
  );

  return (
    <section
      id="tickets"
      aria-labelledby="tickets-heading"
      className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto border-b border-white/[0.08] scroll-mt-20"
    >
      {/* Ambient crimson glow behind ticket deck */}
      <div className="absolute -top-10 left-1/3 w-[480px] h-[260px] bg-[radial-gradient(ellipse_at_center,rgba(217,31,44,0.12)_0%,transparent_70%)] pointer-events-none blur-3xl -z-1" />

      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#D91F2C] text-white font-technical text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] rounded-xs shadow-[0_0_20px_rgba(217,31,44,0.35)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              {presale1Open
                ? `${ticketConfig.presaleLabel} OPEN NOW • S/D ${ticketConfig.presaleDisplayDeadline}`
                : "TIKET RESMI JKBF 2026 • TERSEDIA DI ARTATIX"}
            </span>
            <span className="px-2.5 py-1 bg-white/[0.05] border border-white/15 text-[#C4C4CC] font-technical text-[10px] uppercase tracking-wider rounded-xs">
              EKSKLUSIF DI ARTATIX
            </span>
          </div>

          <h2
            id="tickets-heading"
            className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-white leading-[0.9]"
          >
            {presale1Open ? "TICKETS PRESALE 1" : "TIKET RESMI FESTIVAL"}
            <span className="text-[#D91F2C]">.</span>
          </h2>

          <p className="font-sans text-xs sm:text-sm text-[#A1A1A6] leading-relaxed">
            {presale1Open ? (
              <>
                Amankan tiket nonton langsung{" "}
                <strong className="text-white">mulai {ticketConfig.startingPriceDisplay}</strong>{" "}
                sebelum periode Presale 1 ditutup pada{" "}
                <strong className="text-[#EF3340]">{ticketConfig.presaleDisplayDeadline}</strong>.
              </>
            ) : (
              <>
                Pilih kategori akses menonton kejuaraan dan hiburan festival di GOR Nusantara UGM secara resmi melalui Artatix.
              </>
            )}
          </p>
        </div>

        {/* Filter + Primary Artatix CTA */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          {/* Day Filter Tabs */}
          <div
            role="group"
            aria-label="Filter Hari Tiket"
            className="grid grid-cols-3 sm:flex bg-[#111114] p-1 rounded-xs border border-white/10 gap-1"
          >
            {(
              [
                { id: "ALL", label: "SEMUA (6)" },
                { id: "DAY 1", label: "DAY 1 (19 DES)" },
                { id: "DAY 2", label: "DAY 2 (20 DES)" },
              ] as const
            ).map((tab) => {
              const active = selectedDay === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedDay(tab.id)}
                  aria-pressed={active}
                  className={`px-3 py-2 rounded-xs font-technical text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                    active
                      ? "bg-white text-black shadow-sm"
                      : "text-[#86868B] hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <a
            href={jkbfLinks.ticketsArtatix}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 sm:px-7 py-3 bg-[#D91F2C] hover:bg-[#B81521] active:scale-[0.98] text-white font-display text-base tracking-wider uppercase transition-all rounded-xs shadow-[0_0_25px_rgba(217,31,44,0.4)] inline-flex items-center justify-center gap-2 font-bold"
          >
            <Ticket className="w-4 h-4 shrink-0" />
            <span>BELI DI ARTATIX</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>

      {/* 6 Official Ticket Tier Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 pt-8">
        {filteredTiers.map((tier) => {
          const isFeatured = Boolean(tier.featured);
          return (
            <a
              key={tier.id}
              href={jkbfLinks.ticketsArtatix}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-col justify-between p-5 sm:p-6 rounded-sm border transition-all duration-300 ${
                isFeatured
                  ? "bg-gradient-to-b from-[#1A0D10] via-[#131013] to-[#0E0E11] border-[#D91F2C] shadow-[0_0_35px_rgba(217,31,44,0.18)] hover:shadow-[0_0_45px_rgba(217,31,44,0.32)]"
                  : "bg-[#111114] border-white/10 hover:border-[#D91F2C]/70 hover:bg-[#151519]"
              }`}
            >
              <div className="space-y-3.5">
                {/* Top Row: Day & Special Tag */}
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 font-technical text-[10px] font-bold uppercase tracking-wider text-[#C4C4CC] bg-black/70 px-2.5 py-1 border border-white/10 rounded-xs">
                    <Calendar className="w-3 h-3 text-[#D91F2C]" />
                    <span>
                      {tier.dayLabel} • {tier.dateLabel}
                    </span>
                  </div>

                  {isFeatured ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#D91F2C] text-white font-technical text-[9px] font-bold uppercase tracking-widest rounded-xs">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>BEST VALUE</span>
                    </span>
                  ) : tier.tag ? (
                    <span className="px-2 py-0.5 bg-white/[0.06] border border-white/15 text-[#E4E4E7] font-technical text-[9px] font-bold uppercase tracking-wider rounded-xs">
                      {tier.tag}
                    </span>
                  ) : null}
                </div>

                {/* Tier Title */}
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-white group-hover:text-[#EF3340] transition-colors leading-tight">
                    {tier.name}
                  </h3>
                  {tier.tag && isFeatured && (
                    <span className="inline-block mt-1 font-technical text-[10px] uppercase tracking-widest text-[#EF3340] font-bold">
                      {tier.tag}
                    </span>
                  )}
                </div>

                {/* Access Description */}
                <p className="text-xs text-[#9A9AA2] font-sans leading-relaxed">
                  {tier.access}
                </p>
              </div>

              {/* Price & Direct Action Footer */}
              <div className="pt-4 mt-5 border-t border-white/[0.08] flex items-end justify-between gap-3">
                <div>
                  <span className="font-technical text-[9px] uppercase tracking-[0.2em] text-[#86868B] block">
                    {presale1Open ? "HARGA PRESALE 1" : "TARIF RESMI"}
                  </span>
                  <span className="font-display text-3xl sm:text-4xl font-black text-white tabular-nums tracking-tight leading-none">
                    {presale1Open ? tier.priceDisplay : "CEK ARTATIX"}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs font-technical text-[10px] font-bold uppercase tracking-wider transition-all ${
                    isFeatured
                      ? "bg-[#D91F2C] text-white group-hover:bg-[#B81521]"
                      : "bg-white/[0.07] text-white border border-white/15 group-hover:bg-[#D91F2C] group-hover:border-[#D91F2C]"
                  }`}
                >
                  <span>BELI TIKET</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {/* Bottom Notice Strip: Capo Sekolah Special Price, Official Platform & CP Nafo */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-[#0D0D10] border border-white/10 rounded-xs flex items-start gap-3">
          <div className="p-2 bg-[#D91F2C]/10 border border-[#D91F2C]/30 text-[#D91F2C] rounded-xs shrink-0">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <span className="font-technical text-[10px] uppercase tracking-wider text-[#EF3340] font-bold block">
              HARGA SPESIAL PELAJAR
            </span>
            <p className="text-xs text-[#C4C4CC] leading-relaxed">
              {ticketConfig.schoolSpecialNote}
            </p>
          </div>
        </div>

        <div className="p-4 bg-[#0D0D10] border border-white/10 rounded-xs flex items-start gap-3">
          <div className="p-2 bg-white/5 border border-white/15 text-white rounded-xs shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#D91F2C]" />
          </div>
          <div className="space-y-0.5">
            <span className="font-technical text-[10px] uppercase tracking-wider text-white font-bold block">
              PLATFORM RESMI: ARTATIX
            </span>
            <p className="text-xs text-[#A1A1A6] leading-relaxed">
              {presale1Open
                ? `Batas pembelian Presale 1 hingga ${ticketConfig.presaleDisplayDeadline}.`
                : "Seluruh transaksi e-tiket JKBF 2026 dilayani resmi di Artatix."}
            </p>
          </div>
        </div>

        <a
          href={ticketConfig.contactPerson.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-[#0D0D10] hover:bg-[#141418] border border-white/10 hover:border-[#D91F2C]/60 rounded-xs flex items-center justify-between gap-3 transition-colors group"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xs shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div className="space-y-0.5">
              <span className="font-technical text-[10px] uppercase tracking-wider text-emerald-400 font-bold block">
                CP TIKET PENONTON
              </span>
              <p className="text-xs font-bold text-white">
                {ticketConfig.contactPerson.name} ({ticketConfig.contactPerson.phoneDisplay})
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-white shrink-0" />
        </a>
      </div>
    </section>
  );
}
