/**
 * JKBF 2026 — PUBLICATION CONTROL CONFIGURATION
 *
 * Centralized policy for public vs restricted event information.
 */

export const publication = {
  /** Official event dates (19–20 Desember 2026) — APPROVED */
  showEventDate: true,

  /** Official venue details (GOR Nusantara UGM, Yogyakarta) — APPROVED */
  showVenue: true,

  /** Countdown timer to 19 Desember 2026 — APPROVED */
  showCountdown: true,

  /** Faisal Giru Mega Bintang promotional feature — APPROVED */
  showMegaBintangFaisalGiru: true,

  /** Music artist lineup (names, portraits, schedule) — UNPUBLISHED */
  showMusicLineup: false,

  /** Official 3D arena layout (approved & permitted by authorities) — APPROVED */
  showLegacy3dArena: true,
  showOfficial3dArena: true,

  /** Technical Handbook PDF download — UNPUBLISHED */
  showTechnicalHandbookDownload: false,

  /** Ticket purchasing via Artatix (Presale 1 Live) — APPROVED */
  showTicketing: true,

  /** Fighter/athlete directory and profiles — REMOVED */
  showFighterDirectory: false,

  /** Content competition / Creator Hub backend — REMOVED */
  showContentCompetition: false,

  /** Pay-per-view streaming — REMOVED */
  showPpv: false,

  /** Merchandise storefront — REMOVED */
  showMerchandise: false,

  /** Live tournament bracket — REMOVED */
  showBracket: false,

  /** Day-by-day rundown schedule — UNPUBLISHED until verified rundown is confirmed */
  showSchedule: false,

  /** City pride / voting feature — REMOVED */
  showCityPrideVoting: false,

  /** Fighter registration promotion & Google Form CTA (Auto-disables after 30 Nov 2026) — TIME-GATED */
  showFighterRegistrationPromotion: true,

  /** Content Challenge promotion & Google Form CTA — APPROVED */
  showContentChallengePromotion: true,

  /** Partnership & Sponsorship WhatsApp CTA — APPROVED */
  showPartnershipPromotion: true,

  /** Championship programs & WAKO disciplines — APPROVED */
  showChampionshipPrograms: true,

  /** Disciplines showcase — APPROVED */
  showDisciplines: true,

  /** Organizers section — APPROVED */
  showOrganizers: true,

  /** FAQ section — APPROVED */
  showFaq: true,

  /** Contact & Official Social Media (Instagram + TikTok) — APPROVED */
  showContact: true,
} as const;

export type PublicationKey = keyof typeof publication;
