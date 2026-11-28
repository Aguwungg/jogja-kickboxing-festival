/**
 * OFFICIAL JKBF 2026 — PUBLIC CONTENT CONFIGURATION
 *
 * Single Source of Truth for all APPROVED, PUBLIC-SAFE event facts.
 * Updated with Official Presale 1 Ticketing (Artatix), Fixed 3D Arena Approval,
 * and Time-Aware Fighter Registration Cutoff (30 November 2026 23:59 WIB).
 */

export const EVENT_CONFIG = {
  // ─── Approved Public Identity ───────────────────────────────────────────────
  name: "JOGJA KICKBOXING FESTIVAL 2026",
  shortName: "JKBF 2026",
  campaign: "#JOGJAPUNYANYALI",
  tagline: "RISE • FIGHT • CONQUER",
  brandStatement: "Di balik kalem, ada nyali.",
  heroSupportingCopy:
    "Kompetisi, keberanian, dan sportivitas dalam satu panggung kickboxing di Yogyakarta.",
  region: "Yogyakarta",
  year: "2026",
  dates: {
    startDateSchema: "2026-12-19",
    endDateSchema: "2026-12-20",
    startIso: "2026-12-19T00:00:00+07:00",
    display: "19–20 DESEMBER 2026",
    displayEn: "19–20 DECEMBER 2026",
    compact: "19–20.12.2026",
    label: "TANGGAL RESMI FESTIVAL",
  },
  venue: {
    heading: "THE ARENA AWAITS.",
    name: "GOR NUSANTARA UGM",
    officialFacilityName: "GOR NUSANTARA UGM",
    renamingDate: "9 Januari 2026",
    renamingReference:
      "https://ugm.ac.id/id/berita/cerminkan-nilai-kemajemukan-dan-sportivitas-ugm-resmikan-nama-gor-nusantara/",
    renamingClarification:
      "Jogja Kickboxing Festival 2026 diselenggarakan di GOR Nusantara UGM (diresmikan oleh Universitas Gadjah Mada pada 9 Januari 2026) yang berlokasi di kawasan Lembah UGM / Bulaksumur, Yogyakarta. Arena dilengkapi fasilitas 1 Matras Tatami dan 1 Ring Pertandingan resmi standar WAKO.",
    area: "Kawasan Lembah UGM / Bulaksumur, Sleman, D.I. Yogyakarta",
    city: "YOGYAKARTA",
    fullDisplay: "GOR NUSANTARA UGM, YOGYAKARTA",
    summary:
      "Gelanggang Olahraga Nusantara Universitas Gadjah Mada (GOR Nusantara UGM) menjadi rumah resmi perhelatan dua hari Jogja Kickboxing Festival 2026 di Yogyakarta dengan 1 Tatami dan 1 Ring utama.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=-7.771239,110.377651",
  },

  // ─── Approved Championship Programs ─────────────────────────────────────────
  championshipPrograms: [
    {
      id: "kejurda",
      name: "Kejuaraan Daerah Kickboxing DIY 2026",
      shortName: "KEJURDA DIY 2026",
      description:
        "Kejuaraan Daerah antar Pengurus Cabang Kabupaten/Kota se-DIY. Jalur pembinaan atlet resmi menuju Kejuaraan Nasional untuk kontingen Kota Yogyakarta, Sleman, Bantul, Kulon Progo, dan Gunungkidul.",
      format: "Gugur Murni • Atlet Domisili DIY",
      type: "regional" as const,
    },
    {
      id: "redy-open",
      name: "Redy Open Championship II",
      shortName: "REDY OPEN II",
      description:
        "Kejuaraan terbuka untuk sasana, camp, dan akademi se-Indonesia. Menjaring bakat muda potensial dari seluruh penjuru nusantara dalam format kompetisi bergengsi.",
      format: "Terbuka Nasional • Camp & Akademi",
      type: "open" as const,
    },
    {
      id: "camp-open",
      name: "Camp Open",
      shortName: "CAMP OPEN",
      description:
        "Program kompetisi khusus untuk sasana dan camp kickboxing. Wadah mengukur kemampuan antar akademi beladiri dalam suasana pertandingan resmi.",
      format: "Terbuka • Sasana & Camp",
      type: "open" as const,
    },
    {
      id: "sma-open",
      name: "SMA Open",
      shortName: "SMA OPEN",
      description:
        "Kejuaraan khusus pelajar tingkat SMA/sederajat. Mendorong minat generasi muda terhadap olahraga kickboxing dalam lingkungan kompetisi yang terstruktur dan aman.",
      format: "Pelajar SMA/Sederajat",
      type: "student" as const,
    },
    {
      id: "university-open",
      name: "University Open",
      shortName: "UNIVERSITY OPEN",
      description:
        "Program khusus mahasiswa perguruan tinggi. Ajang pengembangan atlet kickboxing di tingkat kampus dengan format pertandingan K-1 Style.",
      format: "Mahasiswa Perguruan Tinggi",
      type: "student" as const,
    },
    {
      id: "kelas-bintang",
      name: "Kelas Bintang",
      shortName: "KELAS BINTANG",
      description:
        "Partai spesial invitation-only yang mempertemukan atlet kickboxing terseleksi. Laga bergengsi yang menjadi sorotan utama festival.",
      format: "Invitation Only",
      type: "invitation" as const,
    },
    {
      id: "kelas-mega-bintang",
      name: "Kelas Mega Bintang",
      shortName: "KELAS MEGA BINTANG",
      description:
        "Puncak sorotan JKBF 2026. Program invitation-only eksklusif yang menghadirkan figur dan bintang pilihan dalam suasana pertandingan pamungkas.",
      format: "Invitation Only • Partai Utama",
      type: "invitation" as const,
    },
  ],

  // ─── Approved Competition Disciplines ────────────────────────────────────────
  disciplines: [
    {
      id: "point-fighting",
      name: "Point Fighting",
      category: "TATAMI",
      description:
        "Disiplin tatami dengan prinsip controlled contact. Teknik cepat dan presisi pada serangan ke kepala dan torso. Menuntut kecepatan reaksi dan ketepatan teknik tinggi.",
      applicableIn: ["KEJURDA DIY 2026", "REDY OPEN II"],
    },
    {
      id: "kick-light",
      name: "Kick Light",
      category: "TATAMI",
      description:
        "Variasi tatami dengan intensitas kontak terkontrol. Menekankan teknik tendangan dan pukulan yang terkontrol dengan sasaran kepala dan torso.",
      applicableIn: ["KEJURDA DIY 2026", "REDY OPEN II"],
    },
    {
      id: "low-kick",
      name: "Low Kick",
      category: "RINGSPORT",
      description:
        "Disiplin ringsport yang memperbolehkan tendangan ke paha bagian dalam dan luar. Pertandingan di atas ring tali dengan full power striking.",
      applicableIn: ["KEJURDA DIY 2026", "REDY OPEN II"],
    },
    {
      id: "full-contact",
      name: "Full Contact",
      category: "RINGSPORT",
      description:
        "Format ringsport klasik dengan full power striking. Memperbolehkan serangan berkekuatan penuh ke seluruh area target yang diizinkan.",
      applicableIn: ["KEJURDA DIY 2026", "REDY OPEN II"],
    },
    {
      id: "k1-style",
      name: "K-1 Style",
      category: "RINGSPORT",
      description:
        "Disiplin ringsport paling dinamis. Memperbolehkan tendangan paha dan serangan lutut tunggal ke tubuh. Format utama Kelas Bintang, SMA Open, dan University Open.",
      applicableIn: ["KELAS BINTANG", "KELAS MEGA BINTANG", "SMA OPEN", "UNIVERSITY OPEN"],
    },
  ],

  // ─── Approved Organizer Information ──────────────────────────────────────────
  organizers: [
    {
      id: "kbi-diy",
      name: "Kickboxing Indonesia DIY",
      fullName: "Pengurus Provinsi Kickboxing Indonesia Daerah Istimewa Yogyakarta",
      shortName: "Pengprov KBI DIY",
      role: "Penyelenggara Utama & Badan Keolahragaan Resmi",
    },
    {
      id: "noise-comm",
      name: "Noise Comm Indonesia",
      fullName: "Noise Comm Indonesia",
      shortName: "Noise Comm Indonesia",
      role: "Mitra Penyelenggara & Produksi Festival",
    },
  ],

  // ─── Official Social Media (ONLY Instagram & TikTok) ────────────────────────
  social: {
    instagram: {
      platform: "Instagram",
      handle: "@jogjakickboxingfestival",
      url: "https://www.instagram.com/jogjakickboxingfestival/",
    },
    tiktok: {
      platform: "TikTok",
      handle: "@jogjakickboxingfestival",
      url: "https://www.tiktok.com/@jogjakickboxingfestival",
    },
  },

  // ─── Verified Operational Contacts ──────────────────────────────────────────
  contact: {
    coordinators: [
      {
        id: "nafo",
        badge: "TIKET & INFORMASI PENONTON",
        role: "Narahubung Tiket Resmi (Artatix)",
        name: "Nafo",
        phoneDisplay: "0878-9418-4154",
        ctaLabel: "CHAT INFO TIKET (NAFO)",
        whatsappUrl:
          "https://api.whatsapp.com/send/?phone=6287894184154&text&type=phone_number&app_absent=0",
        description:
          "Informasi tiket penonton Presale 1 di Artatix, akses tribun VIP/Standing, dan koordinasi penonton.",
        requiresRegistrationOpen: false,
      },
      {
        id: "priya",
        badge: "ADMINISTRASI & PENDAFTARAN FIGHTER",
        role: "Admin Registrasi Fighter",
        name: "Priya Pratama",
        phoneDisplay: "0838-7260-3935",
        ctaLabel: "HUBUNGI ADMIN FIGHTER",
        whatsappUrl:
          "https://api.whatsapp.com/send/?phone=6283872603935&text&type=phone_number&app_absent=0",
        description:
          "Konsultasi formulir pendaftaran fighter, berkas persyaratan, dan konfirmasi kelas tanding.",
        requiresRegistrationOpen: true,
      },
      {
        id: "ardi",
        badge: "KEMITRAAN & SPONSORSHIP",
        role: "Kemitraan & Sponsor",
        name: "Ardi",
        phoneDisplay: "0813-2928-327",
        ctaLabel: "JADI PARTNER JKBF",
        whatsappUrl:
          "https://api.whatsapp.com/send/?phone=628132928327&text&type=phone_number&app_absent=0",
        description:
          "Pelayanan peluang sponsorship, kolaborasi brand, dan dukungan komersial resmi JKBF 2026.",
        requiresRegistrationOpen: false,
      },
    ],
  },

  // ─── Official Approved FAQ Items ────────────────────────────────────────────
  faq: [
    {
      id: "faq-tiket-beli",
      category: "TIKET",
      q: "Di mana dan bagaimana cara membeli tiket resmi JKBF 2026?",
      a: "Seluruh penjualan tiket penonton resmi Jogja Kickboxing Festival 2026 dilakukan secara eksklusif melalui platform Artatix (https://artatix.co.id/event/jogja_kickboxing_festival_2026/ticket). Tersedia pilihan kategori Standing Day 1 (Rp 39.000), VIP Day 1 (Rp 89.000), Standing Day 2 Tanpa Konser (Rp 39.000), Full Day Pass Day 2 Fight + Konser (Rp 74.000), VIP Day 2 (Rp 89.000), dan Music Performance Only (Rp 44.000).",
    },
    {
      id: "faq-tiket-capo",
      category: "TIKET",
      q: "Apakah ada harga spesial tiket untuk pelajar atau sekolah?",
      a: "Ya. Untuk mendapatkan harga spesial pelajar, silakan menghubungi capo sekolah masing-masing atau narahubung resmi tiket panitia (Nafo: 0878-9418-4154) untuk informasi lebih lanjut.",
    },
    {
      id: "faq-umum-jkbf",
      category: "UMUM",
      q: "Apa itu JKBF 2026?",
      a: "Jogja Kickboxing Festival (JKBF) 2026 adalah kejuaraan olahraga beladiri kickboxing resmi dan festival sportainment yang diselenggarakan oleh Pengurus Provinsi Kickboxing Indonesia DIY (Pengprov KBI DIY) bersama Noise Comm Indonesia. Event ini mengusung semangat #JOGJAPUNYANYALI — RISE • FIGHT • CONQUER.",
    },
    {
      id: "faq-jadwal-lokasi",
      category: "JADWAL & LOKASI",
      q: "Kapan dan di mana JKBF 2026 diselenggarakan?",
      a: "Jogja Kickboxing Festival 2026 diselenggarakan pada tanggal 19–20 Desember 2026 di GOR Nusantara UGM, Yogyakarta (fasilitas 1 Tatami dan 1 Ring pertandingan standar WAKO).",
    },
    {
      id: "faq-kejuaraan-program",
      category: "KEJUARAAN",
      q: "Apa saja program kompetisinya?",
      a: "JKBF 2026 menghadirkan 7 program kejuaraan: Kejurda Kickboxing DIY 2026 (atlet domisili DIY), Redy Open Championship II (terbuka nasional), Camp Open (antar-sasana), SMA Open (pelajar SMA/sederajat), University Open (mahasiswa perguruan tinggi), serta Kelas Bintang dan Kelas Mega Bintang (kategori undangan khusus).",
    },
    {
      id: "faq-reg-cara",
      category: "REGISTRASI",
      q: "Bagaimana ketentuan pendaftaran fighter?",
      a: "Pendaftaran fighter dilakukan melalui formulir Google Form resmi panitia hingga batas akhir 30 November 2026. Setelah tanggal 30 November 2026, portal pendaftaran fighter resmi ditutup otomatis untuk masuk ke tahapan verifikasi berkas dan technical meeting.",
    },
    {
      id: "faq-kampus-sekolah",
      category: "KAMPUS & SEKOLAH",
      q: "Apakah siswa SMA atau mahasiswa dari kampus mana pun bisa ikut?",
      a: "Program SMA Open terbuka bagi pelajar SMA/sederajat dan University Open terbuka bagi mahasiswa aktif perguruan tinggi se-Indonesia sesuai ketentuan dan batas waktu pendaftaran resmi panitia.",
    },
    {
      id: "faq-kontak-resmi",
      category: "KONTAK",
      q: "Siapa yang harus dihubungi untuk tiket penonton atau sponsorship?",
      a: "Untuk pertanyaan seputar tiket penonton resmi di Artatix, hubungi Nafo (0878-9418-4154) via WhatsApp. Untuk peluang kemitraan dan sponsorship, hubungi Ardi melalui tombol JADI PARTNER JKBF.",
    },
  ],
} as const;

// ─── Publication Policy Configuration ─────────────────────────────────────────
export const publicationConfig = {
  eventDate: true,
  venue: true,
  megaBintangFaisalGiru: true,
  musicLineup: false,
  originalHandbook: false,
  legacy3dArena: true,
  usesLedProduction: false,
  fighterRegistration: true,
  contentChallenge: false,
  partnership: true,
  smaOpen: true,
  universityOpen: true,
} as const;

// ─── Verified External Action Links (Single Source of Truth) ──────────────────
export const jkbfLinks = {
  ticketsArtatix:
    "https://artatix.co.id/event/jogja_kickboxing_festival_2026/ticket",
  ticketSupportWhatsApp:
    "https://api.whatsapp.com/send/?phone=6287894184154&text&type=phone_number&app_absent=0",
  fighterRegistration:
    "https://docs.google.com/forms/d/e/1FAIpQLSeXrhAXqaCvaWUgcjXI1Ye19WMQ8KYfHEfVKaA0WR20k7TQCA/viewform",
  contentChallenge:
    "https://docs.google.com/forms/d/e/1FAIpQLScQSXAwAr1qdaJFIdyPrOtJdygRMdUch9VeLrsVss0_r5J79g/viewform",
  partnershipWhatsApp:
    "https://api.whatsapp.com/send/?phone=628132928327&text&type=phone_number&app_absent=0",
  fighterSupportWhatsApp:
    "https://api.whatsapp.com/send/?phone=6283872603935&text&type=phone_number&app_absent=0",
  instagram: "https://www.instagram.com/jogjakickboxingfestival/",
  tiktok: "https://www.tiktok.com/@jogjakickboxingfestival",
  venueMaps:
    "https://www.google.com/maps/search/?api=1&query=-7.771239,110.377651",
} as const;

// ─── Official Spectator Ticket Configuration (Artatix Presale 1) ──────────────
export interface TicketTierItem {
  id: string;
  name: string;
  tag?: string;
  dayLabel: string;
  dateLabel: string;
  access: string;
  price: number;
  priceDisplay: string;
  featured?: boolean;
}

export const ticketConfig = {
  platformName: "Artatix",
  presaleLabel: "PRESALE 1",
  presaleDeadline: "2026-11-30",
  presaleDeadlineIso: "2026-11-30T23:59:59+07:00",
  presaleDisplayDeadline: "30 NOVEMBER 2026",
  startingPriceDisplay: "RP 39.000",
  schoolSpecialNote: "Hubungi capo sekolah masing-masing untuk harga spesial.",
  contactPerson: {
    name: "Nafo",
    phoneDisplay: "0878-9418-4154",
    whatsappUrl: jkbfLinks.ticketSupportWhatsApp,
  },
  tiers: [
    {
      id: "standing-day-1",
      name: "STANDING DAY 1",
      dayLabel: "DAY 1",
      dateLabel: "19 DES 2026",
      access: "Akses Area Standing • Babak Penyisihan Tatami & Ring",
      price: 39000,
      priceDisplay: "RP 39.000",
    },
    {
      id: "vip-day-1",
      name: "VIP DAY 1",
      dayLabel: "DAY 1",
      dateLabel: "19 DES 2026",
      access: "Kursi VIP Ringside • Jarak Pandang Dekat Tatami & Ring",
      price: 89000,
      priceDisplay: "RP 89.000",
    },
    {
      id: "standing-day-2",
      name: "STANDING DAY 2",
      tag: "TANPA KONSER",
      dayLabel: "DAY 2",
      dateLabel: "20 DES 2026",
      access: "Akses Area Standing • Pertandingan Semifinal & Final",
      price: 39000,
      priceDisplay: "RP 39.000",
    },
    {
      id: "full-day-pass-day-2",
      name: "FULL DAY PASS DAY 2",
      tag: "FIGHT + KONSER",
      dayLabel: "DAY 2",
      dateLabel: "20 DES 2026",
      access: "Akses Penuh Laga Puncak Main Event + Pertunjukan Konser",
      price: 74000,
      priceDisplay: "RP 74.000",
      featured: true,
    },
    {
      id: "vip-day-2",
      name: "VIP DAY 2",
      dayLabel: "DAY 2",
      dateLabel: "20 DES 2026",
      access: "Kursi VIP Ringside Main Event, Kelas Bintang & Konser",
      price: 89000,
      priceDisplay: "RP 89.000",
    },
    {
      id: "music-performance-only",
      name: "MUSIC PERFORMANCE ONLY",
      dayLabel: "DAY 2",
      dateLabel: "20 DES 2026",
      access: "Akses Khusus Area Pertunjukan Musik Festival",
      price: 44000,
      priceDisplay: "RP 44.000",
    },
  ] as TicketTierItem[],
} as const;

// ─── Fighter Registration Status & Deadlines ──────────────────────────────────
export const registrationConfig = {
  extended: true,
  deadline: "2026-11-30",
  deadlineIso: "2026-11-30T23:59:59+07:00",
  displayDeadline: "30 NOVEMBER 2026",
  statusLabel: "PENDAFTARAN FIGHTER DIBUKA!",
  headline: "YOUR FIGHT STARTS HERE.",
  supportingText:
    "Kesempatan masih terbuka untuk mengikuti rangkaian kejuaraan JKBF 2026 di GOR Nusantara UGM. Daftarkan dirimu melalui formulir resmi yang telah disediakan.",
  adminName: "Priya Pratama",
  adminCtaLabel: "HUBUNGI ADMIN FIGHTER",
  timezone: "Asia/Jakarta",
} as const;

// ─── Time-Aware Cutoffs (Evaluated against WIB / Asia/Jakarta) ───────────────
export const FIGHTER_REGISTRATION_CUTOFF_MS = new Date(
  registrationConfig.deadlineIso
).getTime();

export const PRESALE_1_CUTOFF_MS = new Date(
  ticketConfig.presaleDeadlineIso
).getTime();

export function isFighterRegistrationOpen(nowMs: number = Date.now()): boolean {
  return nowMs <= FIGHTER_REGISTRATION_CUTOFF_MS;
}

export function isPresale1Open(nowMs: number = Date.now()): boolean {
  return nowMs <= PRESALE_1_CUTOFF_MS;
}

// ─── Mega Bintang Featured Config ─────────────────────────────────────────────
export const megaBintangConfig = {
  heading: "MEGA BINTANG JKBF 2026",
  featuredName: "FAISAL GIRU",
  supportingText:
    "Faisal Giru hadir sebagai salah satu Mega Bintang dalam rangkaian JKBF 2026.",
  secondaryNote:
    "Informasi detail mengenai konsep penampilan atau partai akan diumumkan panitia setelah konfirmasi final.",
  verifiedInstagramPostUrl: "",
  postVerified: false,
  image: "/images/jkbf-photo/crimson_strong_desktop/jkbf-hero-fight-desktop-1920x1080.webp",
  imageAlt: "Atmosfer pertarungan ring kickboxing Mega Bintang JKBF 2026",
} as const;

// ─── Partnership & Commercial Sponsorship Configuration ───────────────────────
export const partnershipConfig = {
  headline: "BE PART OF THE MOVEMENT.",
  subHeadline: "PARTNERSHIP & SPONSORSHIP",
  supportingText:
    "Jadilah bagian dari JKBF 2026 melalui peluang kolaborasi dan kemitraan bersama penyelenggara.",
  contactPerson: "Ardi",
  ctaLabel: "JADI PARTNER JKBF",
  supportLabel: "Hubungi Ardi via WhatsApp untuk kerja sama brand dan sponsorship.",
} as const;
