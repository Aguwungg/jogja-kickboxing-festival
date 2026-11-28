import Link from "next/link";
import { ArrowUpRight, HelpCircle, ShieldCheck, Calendar, MapPin, Ticket } from "lucide-react";
import { EVENT_CONFIG, jkbfLinks, ticketConfig } from "@/lib/event-config";
import { InstagramIcon, TikTokIcon } from "@/components/layout/SocialIcons";
import CoordinatorsGrid from "@/components/contact/CoordinatorsGrid";

export const metadata = {
  title: "Kontak & Media Sosial Resmi | JKBF 2026",
  description:
    "Hubungi panitia resmi Jogja Kickboxing Festival 2026 langsung via WhatsApp untuk info tiket penonton (Nafo), administrasi fighter, dan kemitraan sponsor (Ardi).",
};

export default function KontakPage() {
  return (
    <main className="flex-1 flex flex-col w-full min-h-screen bg-black text-[#F5F5F7] pt-24 sm:pt-28 lg:pt-36 pb-24 sm:pb-32 font-sans">
      {/* ═════════════════════════════════════════════════════════════════════
          1. COMBAT SPORT HERO HEADER
      ═════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-8 sm:pb-10 w-full border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-xs bg-black/80 border border-white/15 mb-4 sm:mb-6">
          <span className="w-2 h-2 rounded-xs bg-[#D91F2C]" />
          <p className="text-[#D91F2C] text-[11px] sm:text-xs font-technical uppercase tracking-[0.25em] font-bold">
            HUBUNGI KAMI // KONTAK RESMI PANITIA
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-display font-black uppercase tracking-tight leading-[0.88] text-white">
              <span className="bg-gradient-to-b from-white via-[#F5F5F7] to-[#B0B0B8] bg-clip-text text-transparent">
                MARI
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#FF3B30] to-[#D91F2C] bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(217,31,44,0.5)]">
                TERHUBUNG.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-xs sm:text-sm md:text-base text-[#86868B] font-sans leading-relaxed">
              Hubungi langsung koordinator resmi festival melalui WhatsApp untuk informasi tiket penonton, administrasi fighter, atau kemitraan brand &amp; sponsorship.
            </p>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. CONFIRMED OPERATIONAL WHATSAPP CONTACTS
      ═════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 w-full">
        <div className="mb-5 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-technical text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#D91F2C] font-bold mb-0.5">
              KOMUNIKASI LANGSUNG
            </p>
            <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-white">
              KONTAK OPERASIONAL RESMI WHATSAPP
            </h2>
          </div>

          <a
            href={jkbfLinks.ticketsArtatix}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#D91F2C]/15 hover:bg-[#D91F2C] border border-[#D91F2C]/40 text-[#EF3340] hover:text-white font-technical text-xs font-bold uppercase tracking-wider rounded-xs transition-colors w-fit"
          >
            <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
            <span>BELI TIKET RESMI DI ARTATIX</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <CoordinatorsGrid />

        <div className="mt-5 p-4 bg-[#0D0D11] border border-white/10 rounded-xs text-xs text-[#A1A1AA]">
          <strong className="text-white uppercase font-technical tracking-wider">Harga Spesial Pelajar: </strong>
          {ticketConfig.schoolSpecialNote}
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          3. STAY CONNECTED — OFFICIAL SOCIAL MEDIA (INSTAGRAM & TIKTOK ONLY)
      ═════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-14 w-full">
        <div className="mb-5 sm:mb-6 pt-8 border-t border-white/[0.08]">
          <p className="font-technical text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#D91F2C] font-bold mb-0.5">
            STAY CONNECTED
          </p>
          <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-white">
            KANAL MEDIA SOSIAL RESMI
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <a
            href={EVENT_CONFIG.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ikuti Instagram Resmi JKBF (@jogjakickboxingfestival)"
            className="group p-6 bg-[#111114] border border-white/10 hover:border-[#D91F2C] rounded-sm transition-all flex items-center justify-between gap-4 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xs bg-[#D91F2C]/15 border border-[#D91F2C]/40 flex items-center justify-center text-[#D91F2C] group-hover:bg-[#D91F2C] group-hover:text-white transition-colors shrink-0">
                <InstagramIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="font-technical text-[10px] uppercase tracking-widest text-[#86868B] block">
                  INSTAGRAM RESMI
                </span>
                <p className="font-display text-xl sm:text-2xl uppercase tracking-wide text-white mt-0.5">
                  {EVENT_CONFIG.social.instagram.handle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-[#86868B] group-hover:text-[#D91F2C] transition-colors shrink-0" aria-hidden="true" />
          </a>

          <a
            href={EVENT_CONFIG.social.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ikuti TikTok Resmi JKBF (@jogjakickboxingfestival)"
            className="group p-6 bg-[#111114] border border-white/10 hover:border-[#D91F2C] rounded-sm transition-all flex items-center justify-between gap-4 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xs bg-white/5 border border-white/15 flex items-center justify-center text-white group-hover:bg-[#D91F2C] group-hover:border-[#D91F2C] transition-colors shrink-0">
                <TikTokIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="font-technical text-[10px] uppercase tracking-widest text-[#86868B] block">
                  TIKTOK RESMI
                </span>
                <p className="font-display text-xl sm:text-2xl uppercase tracking-wide text-white mt-0.5">
                  {EVENT_CONFIG.social.tiktok.handle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-[#86868B] group-hover:text-[#D91F2C] transition-colors shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          4. EVENT SNAPSHOT & QUICK LINKS
      ═════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <div className="p-4 sm:p-5 bg-[#111114] border border-white/10 rounded-sm flex items-start gap-3">
            <div className="p-2 bg-[#D91F2C]/10 border border-[#D91F2C]/25 text-[#D91F2C] rounded-xs shrink-0">
              <Calendar className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <span className="font-technical text-[10px] uppercase font-bold tracking-wider text-[#86868B]">
                JADWAL &amp; VENUE RESMI
              </span>
              <p className="font-display text-sm sm:text-base uppercase tracking-wide text-white mt-0.5">
                {EVENT_CONFIG.dates.display}
              </p>
              <Link
                href="/venue"
                className="text-[10px] sm:text-[11px] text-[#D91F2C] hover:underline font-technical uppercase font-bold inline-flex items-center gap-1 mt-0.5"
              >
                <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{EVENT_CONFIG.venue.fullDisplay}</span>
              </Link>
            </div>
          </div>

          <div className="p-4 sm:p-5 bg-[#111114] border border-white/10 rounded-sm flex items-start gap-3">
            <div className="p-2 bg-white/5 border border-white/10 text-white rounded-xs shrink-0">
              <HelpCircle className="w-4 h-4 text-[#D91F2C]" aria-hidden="true" />
            </div>
            <div>
              <span className="font-technical text-[10px] uppercase font-bold tracking-wider text-[#86868B]">
                JAWABAN CEPAT
              </span>
              <p className="font-display text-sm sm:text-base uppercase tracking-wide text-white mt-0.5">
                Pusat Tanya Jawab (FAQ)
              </p>
              <Link
                href="/faq"
                className="text-[10px] sm:text-[11px] text-[#D91F2C] hover:underline font-technical uppercase font-bold inline-flex items-center gap-1 mt-0.5"
              >
                <span>LIHAT FAQ RESMI</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="p-4 sm:p-5 bg-[#111114] border border-white/10 rounded-sm flex items-start gap-3">
            <div className="p-2 bg-[#D91F2C]/10 border border-[#D91F2C]/25 text-[#D91F2C] rounded-xs shrink-0">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <span className="font-technical text-[10px] uppercase font-bold tracking-wider text-[#86868B]">
                PENYELENGGARA RESMI
              </span>
              <p className="font-display text-sm sm:text-base uppercase tracking-wide text-white mt-0.5">
                Pengprov KBI DIY
              </p>
              <p className="text-[10px] sm:text-[11px] text-[#86868B] mt-0.5">
                Bersama Noise Comm Indonesia.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
