
"use client";

import {
  useState,
  useEffect,
  useRef,
  Suspense,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import { toPng } from "html-to-image";

import {
  Music,
  Crown,
  Plane,
  Trophy,
  Film,
  Drama,
  Heart,
  Cake,
  Share2,
  Download,
  Copy,
  Check,
  RotateCw,
  QrCode,
  Sparkles,
  ShieldCheck,
  Ticket,
  MoveHorizontal,
  MoveVertical,
  MapPin,
  CalendarDays,
  Clock3,
  Armchair,
  PlaneTakeoff,
  Goal,
  Mic2,
  PartyPopper,
  Gem,
  Clapperboard,
  Lock,
  Maximize2,
  Minimize2,
  Palette,
  User,
  Phone,
  MessageSquare,
  Send,
  Hash,
  Link2,
} from "lucide-react";

import { Logo } from "@/components/Logo";

type LayoutMode = "horizontal" | "vertical";

type CardData = {
  user_id?: string;
  type?: string;
  theme?: string;
  layout?: LayoutMode;

  title?: string;
  description?: string;
  sender_name?: string;
  receiver_name?: string;
  message?: string;

  image?: string;
  background?: string;

  event_date?: string;
  event_time?: string;
  location?: string;
  phone?: string;

  slug?: string;
  qr_code?: string;

  flight_number?: string;
  origin?: string;
  destination?: string;
  section?: string;
  gate?: string;
  seat?: string;

  organizer?: string;
};

const categoriesConfig: Record<string, any> = {
  flight: {
    id: "flight",
    label: "پرواز",
    icon: Plane,
    defaultBadge: "EMIRATES BOARDING PASS",
  },

  concert: {
    id: "concert",
    label: "کنسرت",
    icon: Music,
    defaultBadge: "LIVE CONCERT PASS",
  },

  football: {
    id: "football",
    label: "فوتبال",
    icon: Trophy,
    defaultBadge: "MATCH VIP TICKET",
  },

  cinema: {
    id: "cinema",
    label: "سینما",
    icon: Film,
    defaultBadge: "IMAX MOVIE PASS",
  },

  membership: {
    id: "membership",
    label: "عضویت",
    icon: Crown,
    defaultBadge: "VIP ACCESS CARD",
  },

  theater: {
    id: "theater",
    label: "تئاتر",
    icon: Drama,
    defaultBadge: "ROYAL SHOW PASS",
  },

  wedding: {
    id: "wedding",
    label: "عروسی",
    icon: Heart,
    defaultBadge: "SPECIAL INVITATION",
  },

  party: {
    id: "party",
    label: "جشن / تولد",
    icon: Cake,
    defaultBadge: "GUEST ENTRY PASS",
  },
};

const themesConfig = [
  {
    id: "emerald",
    label: "Emerald",
    spine: "bg-emerald-700 text-white",
    body: "bg-white text-slate-900",
    stub: "bg-emerald-950 text-white",
    accent: "text-emerald-600",
  },
  {
    id: "dark-emerald",
    label: "Dark Emerald",
    spine: "bg-emerald-500 text-black",
    body: "bg-[#042119] text-emerald-50",
    stub: "bg-[#01140e] text-emerald-200",
    accent: "text-emerald-400",
  },
  {
    id: "black",
    label: "Black",
    spine: "bg-black text-white",
    body: "bg-zinc-950 text-white",
    stub: "bg-black text-white",
    accent: "text-emerald-400",
  },
  {
    id: "white",
    label: "Pure White",
    spine: "bg-slate-900 text-white",
    body: "bg-white text-slate-900",
    stub: "bg-slate-900 text-white",
    accent: "text-slate-700",
  },
  {
    id: "cyber",
    label: "Cyber Neon",
    spine: "bg-lime-400 text-black",
    body: "bg-slate-950 text-lime-400",
    stub: "bg-black text-lime-400",
    accent: "text-lime-300",
  },
  {
    id: "gold",
    label: "Royal Gold",
    spine: "bg-[#1c1917] text-amber-400",
    body: "bg-[#fefce8] text-slate-900",
    stub: "bg-[#1c1917] text-amber-300",
    accent: "text-amber-600",
  },
  {
    id: "ocean",
    label: "Ocean",
    spine: "bg-sky-600 text-white",
    body: "bg-sky-50 text-slate-900",
    stub: "bg-sky-950 text-white",
    accent: "text-sky-600",
  },
  {
    id: "crimson",
    label: "Crimson",
    spine: "bg-rose-700 text-white",
    body: "bg-rose-50 text-slate-900",
    stub: "bg-rose-950 text-white",
    accent: "text-rose-600",
  },
  {
    id: "purple",
    label: "Royal Purple",
    spine: "bg-purple-700 text-white",
    body: "bg-purple-50 text-slate-900",
    stub: "bg-purple-950 text-white",
    accent: "text-purple-600",
  },
  {
    id: "midnight",
    label: "Midnight",
    spine: "bg-indigo-950 text-white",
    body: "bg-slate-900 text-white",
    stub: "bg-indigo-950 text-indigo-200",
    accent: "text-indigo-400",
  },
  {
    id: "rose",
    label: "Rose",
    spine: "bg-pink-600 text-white",
    body: "bg-pink-50 text-slate-900",
    stub: "bg-pink-950 text-white",
    accent: "text-pink-600",
  },
  {
    id: "lavender",
    label: "Lavender",
    spine: "bg-violet-500 text-white",
    body: "bg-violet-50 text-slate-900",
    stub: "bg-violet-950 text-white",
    accent: "text-violet-600",
  },
  {
    id: "orange",
    label: "Orange",
    spine: "bg-orange-600 text-white",
    body: "bg-orange-50 text-slate-900",
    stub: "bg-orange-950 text-white",
    accent: "text-orange-600",
  },
  {
    id: "sunset",
    label: "Sunset",
    spine: "bg-red-600 text-white",
    body: "bg-orange-50 text-slate-900",
    stub: "bg-red-950 text-white",
    accent: "text-orange-600",
  },
  {
    id: "teal",
    label: "Teal",
    spine: "bg-teal-600 text-white",
    body: "bg-teal-50 text-slate-900",
    stub: "bg-teal-950 text-white",
    accent: "text-teal-600",
  },
  {
    id: "cyan",
    label: "Cyan",
    spine: "bg-cyan-600 text-white",
    body: "bg-cyan-50 text-slate-900",
    stub: "bg-cyan-950 text-white",
    accent: "text-cyan-600",
  },
  {
    id: "blue",
    label: "Royal Blue",
    spine: "bg-blue-700 text-white",
    body: "bg-blue-50 text-slate-900",
    stub: "bg-blue-950 text-white",
    accent: "text-blue-600",
  },
  {
    id: "indigo",
    label: "Indigo",
    spine: "bg-indigo-700 text-white",
    body: "bg-indigo-50 text-slate-900",
    stub: "bg-indigo-950 text-white",
    accent: "text-indigo-600",
  },
  {
    id: "lime",
    label: "Lime",
    spine: "bg-lime-600 text-black",
    body: "bg-lime-50 text-slate-900",
    stub: "bg-lime-950 text-lime-200",
    accent: "text-lime-700",
  },
  {
    id: "forest",
    label: "Forest",
    spine: "bg-green-900 text-white",
    body: "bg-green-50 text-slate-900",
    stub: "bg-green-950 text-white",
    accent: "text-green-700",
  },
  {
    id: "mint",
    label: "Mint",
    spine: "bg-emerald-400 text-black",
    body: "bg-emerald-50 text-slate-900",
    stub: "bg-emerald-950 text-white",
    accent: "text-emerald-700",
  },
  {
    id: "aqua",
    label: "Aqua",
    spine: "bg-cyan-400 text-black",
    body: "bg-cyan-50 text-slate-900",
    stub: "bg-cyan-950 text-white",
    accent: "text-cyan-700",
  },
  {
    id: "wine",
    label: "Wine",
    spine: "bg-red-950 text-white",
    body: "bg-red-50 text-slate-900",
    stub: "bg-black text-red-200",
    accent: "text-red-700",
  },
  {
    id: "coffee",
    label: "Coffee",
    spine: "bg-stone-900 text-white",
    body: "bg-stone-50 text-stone-900",
    stub: "bg-stone-950 text-white",
    accent: "text-amber-700",
  },
  {
    id: "sand",
    label: "Sand",
    spine: "bg-amber-700 text-white",
    body: "bg-amber-50 text-stone-900",
    stub: "bg-stone-900 text-white",
    accent: "text-amber-700",
  },
  {
    id: "ice",
    label: "Ice",
    spine: "bg-slate-600 text-white",
    body: "bg-slate-50 text-slate-900",
    stub: "bg-slate-900 text-white",
    accent: "text-sky-600",
  },
  {
    id: "steel",
    label: "Steel",
    spine: "bg-slate-700 text-white",
    body: "bg-slate-100 text-slate-900",
    stub: "bg-slate-950 text-white",
    accent: "text-slate-700",
  },
  {
    id: "plum",
    label: "Plum",
    spine: "bg-fuchsia-800 text-white",
    body: "bg-fuchsia-50 text-slate-900",
    stub: "bg-fuchsia-950 text-white",
    accent: "text-fuchsia-700",
  },
  {
    id: "magenta",
    label: "Magenta",
    spine: "bg-fuchsia-600 text-white",
    body: "bg-fuchsia-50 text-slate-900",
    stub: "bg-fuchsia-950 text-white",
    accent: "text-fuchsia-600",
  },
  {
    id: "coral",
    label: "Coral",
    spine: "bg-rose-500 text-white",
    body: "bg-rose-50 text-slate-900",
    stub: "bg-rose-950 text-white",
    accent: "text-rose-600",
  },
  {
    id: "yellow",
    label: "Yellow",
    spine: "bg-yellow-400 text-black",
    body: "bg-yellow-50 text-slate-900",
    stub: "bg-yellow-950 text-yellow-200",
    accent: "text-yellow-700",
  },
  {
    id: "amber",
    label: "Amber",
    spine: "bg-amber-500 text-black",
    body: "bg-amber-50 text-slate-900",
    stub: "bg-amber-950 text-white",
    accent: "text-amber-700",
  },
  {
    id: "sky",
    label: "Sky",
    spine: "bg-sky-500 text-white",
    body: "bg-sky-50 text-slate-900",
    stub: "bg-sky-950 text-white",
    accent: "text-sky-700",
  },
  {
    id: "navy",
    label: "Navy",
    spine: "bg-blue-950 text-white",
    body: "bg-slate-100 text-slate-900",
    stub: "bg-blue-950 text-white",
    accent: "text-blue-800",
  },
  {
    id: "mint-dark",
    label: "Dark Mint",
    spine: "bg-teal-700 text-white",
    body: "bg-[#042c2a] text-white",
    stub: "bg-[#021b1a] text-teal-200",
    accent: "text-teal-300",
  },
  {
    id: "neon-purple",
    label: "Neon Purple",
    spine: "bg-purple-400 text-black",
    body: "bg-slate-950 text-purple-300",
    stub: "bg-black text-purple-400",
    accent: "text-purple-300",
  },
  {
    id: "neon-blue",
    label: "Neon Blue",
    spine: "bg-blue-400 text-black",
    body: "bg-slate-950 text-blue-300",
    stub: "bg-black text-blue-400",
    accent: "text-blue-300",
  },
  {
    id: "neon-red",
    label: "Neon Red",
    spine: "bg-red-400 text-black",
    body: "bg-slate-950 text-red-300",
    stub: "bg-black text-red-400",
    accent: "text-red-300",
  },
  {
    id: "carbon",
    label: "Carbon",
    spine: "bg-zinc-800 text-white",
    body: "bg-zinc-950 text-zinc-100",
    stub: "bg-black text-zinc-200",
    accent: "text-emerald-400",
  },
  {
    id: "luxury",
    label: "Luxury",
    spine: "bg-black text-amber-300",
    body: "bg-[#fffdf5] text-slate-900",
    stub: "bg-black text-amber-300",
    accent: "text-amber-600",
  },
];

/* =========================================================
   PERSIAN DATE
========================================================= */

const persianMonths = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

function gregorianToJalali(
  gy: number,
  gm: number,
  gd: number
) {
  const gdm = [
    0,
    31,
    59,
    90,
    120,
    151,
    181,
    212,
    243,
    273,
    304,
    334,
  ];

  let jy: number;
  let jm: number;
  let jd: number;

  if (gy > 1600) {
    jy = 979;
    gy -= 1600;
  } else {
    jy = 0;
    gy -= 621;
  }

  const gy2 = gm > 2 ? gy + 1 : gy;

  let days =
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) -
    80 +
    gd +
    gdm[gm - 1];

  jy += 33 * Math.floor(days / 12053);

  days %= 12053;

  jy += 4 * Math.floor(days / 1461);

  days %= 1461;

  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }

  if (days < 186) {
    jm = 1 + Math.floor(days / 31);
    jd = 1 + (days % 31);
  } else {
    jm = 7 + Math.floor((days - 186) / 30);
    jd = 1 + ((days - 186) % 30);
  }

  return {
    year: jy,
    month: jm,
    day: jd,
  };
}

function formatPersianDate(dateValue?: string) {
  if (!dateValue) return "";

  try {
    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return dateValue;
    }

    const jalali = gregorianToJalali(
      date.getFullYear(),
      date.getMonth() + 1,
      date.getDate()
    );

    return `${jalali.day} ${persianMonths[jalali.month - 1]} ${jalali.year}`;
  } catch {
    return dateValue;
  }
}

/* =========================================================
   TYPE VISUAL
========================================================= */

function TypeVisual({
  activeType,
}: {
  activeType: string;
}) {
  const common =
    "absolute pointer-events-none opacity-[0.055] select-none";

  switch (activeType) {
    case "flight":
      return (
        <>
          <PlaneTakeoff
            className={`${common} w-[clamp(140px,25vw,280px)] h-[clamp(140px,25vw,280px)] right-[-20px] bottom-[-50px] rotate-[-18deg]`}
          />

          <div className="absolute right-5 bottom-3 text-[7px] font-mono tracking-[0.3em] opacity-30">
            BOARDING • GATE • DEPARTURE
          </div>
        </>
      );

    case "concert":
      return (
        <>
          <Music
            className={`${common} w-[clamp(140px,25vw,280px)] h-[clamp(140px,25vw,280px)] right-[-10px] bottom-[-45px] rotate-12`}
          />

          <div className="absolute right-5 bottom-3 text-[7px] font-mono tracking-[0.3em] opacity-30">
            LIVE • SOUND • STAGE
          </div>
        </>
      );

    case "football":
      return (
        <>
          <Goal
            className={`${common} w-[clamp(140px,25vw,280px)] h-[clamp(140px,25vw,280px)] right-[-25px] bottom-[-55px]`}
          />

          <div className="absolute right-5 bottom-3 text-[7px] font-mono tracking-[0.3em] opacity-30">
            MATCH • STADIUM • KICK OFF
          </div>
        </>
      );

    case "cinema":
      return (
        <>
          <Clapperboard
            className={`${common} w-[clamp(140px,25vw,280px)] h-[clamp(140px,25vw,280px)] right-[-15px] bottom-[-45px] rotate-[-8deg]`}
          />

          <div className="absolute right-5 bottom-3 text-[7px] font-mono tracking-[0.3em] opacity-30">
            IMAX • SCREEN • MOVIE
          </div>
        </>
      );

    case "membership":
      return (
        <>
          <Gem
            className={`${common} w-[clamp(140px,25vw,280px)] h-[clamp(140px,25vw,280px)] right-[-10px] bottom-[-45px]`}
          />

          <div className="absolute right-5 bottom-3 text-[7px] font-mono tracking-[0.3em] opacity-30">
            MEMBER • VIP • ACCESS
          </div>
        </>
      );

    case "theater":
      return (
        <>
          <Drama
            className={`${common} w-[clamp(140px,25vw,280px)] h-[clamp(140px,25vw,280px)] right-[-10px] bottom-[-40px]`}
          />

          <div className="absolute right-5 bottom-3 text-[7px] font-mono tracking-[0.3em] opacity-30">
            STAGE • SHOW • PERFORMANCE
          </div>
        </>
      );

    case "wedding":
      return (
        <>
          <Heart
            className={`${common} w-[clamp(140px,25vw,280px)] h-[clamp(140px,25vw,280px)] right-[-10px] bottom-[-40px]`}
          />

          <div className="absolute right-5 bottom-3 text-[7px] font-mono tracking-[0.3em] opacity-30">
            LOVE • FOREVER • TOGETHER
          </div>
        </>
      );

    case "party":
      return (
        <>
          <PartyPopper
            className={`${common} w-[clamp(140px,25vw,280px)] h-[clamp(140px,25vw,280px)] right-[-10px] bottom-[-40px] rotate-[-10deg]`}
          />

          <div className="absolute right-5 bottom-3 text-[7px] font-mono tracking-[0.3em] opacity-30">
            PARTY • CELEBRATION • FUN
          </div>
        </>
      );

    default:
      return null;
  }
}

/* =========================================================
   REALISTIC PUNCH HOLES
========================================================= */

function PunchHoles({
  vertical,
}: {
  vertical: boolean;
}) {
  const count = vertical ? 11 : 15;

  return (
    <div
      className={
        vertical
          ? "absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between px-[1px] pointer-events-none z-30"
          : "absolute top-0 bottom-0 left-1/2 -translate-x-1/2 flex flex-col justify-between py-[1px] pointer-events-none z-30"
      }
    >
      {Array.from({ length: count }).map((_, index) => (
        <span
          key={index}
          className="
            relative
            block
            w-[15px]
            h-[15px]
            sm:w-[17px]
            sm:h-[17px]
            rounded-full
            bg-slate-300/90
            border
            border-slate-400/80
            shadow-[inset_1px_1px_2px_rgba(0,0,0,.25),inset_-1px_-1px_2px_rgba(255,255,255,.9)]
          "
        >
          <span
            className="
              absolute
              inset-[3px]
              rounded-full
              bg-slate-100
              shadow-[inset_0_1px_2px_rgba(0,0,0,.18)]
            "
          />

          <span
            className="
              absolute
              inset-0
              rounded-full
              border
              border-white/70
              opacity-70
            "
          />
        </span>
      ))}
    </div>
  );
}

/* =========================================================
   INFO ITEM
========================================================= */

function InfoItem({
  icon,
  label,
  value,
  theme,
  rtl = false,
}: any) {
  if (!value) return null;

  return (
    <div
      className={`min-w-0 ${
        rtl ? "text-right" : ""
      }`}
    >
      <div
        className={`flex items-center gap-1 text-[7px] sm:text-[8px] font-black tracking-widest uppercase ${theme.accent}`}
      >
        <span className="[&>svg]:w-3 [&>svg]:h-3 shrink-0">
          {icon}
        </span>

        {label}
      </div>

      <div className="text-[9px] sm:text-[10px] font-black font-mono mt-0.5 truncate">
        {value}
      </div>
    </div>
  );
}

/* =========================================================
   MESSAGE BOX
========================================================= */

function MessageBox({
  message,
  theme,
}: {
  message?: string;
  theme: any;
}) {
  if (!message) return null;

  return (
    <div className="relative z-10 rounded-xl sm:rounded-2xl border border-current/10 bg-black/[0.025] px-3 py-2">
      <div
        className={`flex items-center gap-1.5 text-[7px] sm:text-[8px] font-black tracking-widest uppercase ${theme.accent}`}
      >
        <MessageSquare className="w-3 h-3" />
        MESSAGE
      </div>

      <p className="mt-1 text-[8px] sm:text-[10px] leading-relaxed font-bold line-clamp-2">
        {message}
      </p>
    </div>
  );
}

/* =========================================================
   CARD
========================================================= */

function Dynamic3DTicket({
  cardData,
  activeType,
  theme,
  ticketId,
  ticketUrl,
  isFlipped,
  layout,
  frontRef,
  backRef,
}: {
  cardData: CardData | null;
  activeType: string;
  theme: any;
  ticketId: string;
  ticketUrl: string;
  isFlipped: boolean;
  layout: LayoutMode;
  frontRef: React.RefObject<HTMLDivElement | null>;
  backRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [transformStyle, setTransformStyle] =
    useState("");

  const cat =
    categoriesConfig[activeType] ||
    categoriesConfig.concert;

  const CategoryIcon = cat.icon;

  const isVertical = layout === "vertical";

  const jalaliDate = formatPersianDate(
    cardData?.event_date
  );

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    if (isFlipped) return;

    if (
      typeof window !== "undefined" &&
      window.innerWidth < 768
    ) {
      return;
    }

    const rect =
      e.currentTarget.getBoundingClientRect();

    const x =
      e.clientX -
      rect.left -
      rect.width / 2;

    const y =
      e.clientY -
      rect.top -
      rect.height / 2;

    const rotateX =
      (-y / rect.height) * 5;

    const rotateY =
      (x / rect.width) * 5;

    setTransformStyle(
      `perspective(1400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`
    );
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      className={`
        relative
        w-full
        ${
          isVertical
            ? "max-w-[390px] aspect-[0.63]"
            : "max-w-[900px] aspect-[2.28/1]"
        }
      `}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform:
            transformStyle ||
            `perspective(1400px) rotateX(0deg) rotateY(${
              isFlipped ? 180 : 0
            }deg)`,
        }}
        className="
          relative
          w-full
          h-full
          [transform-style:preserve-3d]
          transition-transform
          duration-500
          ease-out
          cursor-pointer
        "
      >
        {/* =================================================
            FRONT
        ================================================= */}

        <div
          ref={frontRef}
          className={`
            absolute
            inset-0
            overflow-hidden
            [backface-visibility:hidden]
            border
            border-slate-200/80
            shadow-[0_20px_50px_rgba(0,0,0,.12)]
            flex
            ${
              isVertical
                ? "flex-col rounded-[clamp(20px,5vw,34px)]"
                : "flex-row rounded-[clamp(18px,3vw,30px)]"
            }
          `}
        >
          {/* SPINE */}

          <div
            className={`
              ${theme.spine}
              shrink-0
              flex
              items-center
              justify-between
              ${
                isVertical
                  ? "w-full h-[14%] min-h-[55px] px-[5%]"
                  : "w-[7.5%] min-w-[52px] h-full flex-col py-[4%]"
              }
            `}
          >
            <Logo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />

            <div
              className={`
                text-[7px]
                sm:text-[9px]
                font-mono
                tracking-[.18em]
                font-bold
                uppercase
                opacity-80
                text-center
                ${
                  isVertical
                    ? ""
                    : "[writing-mode:vertical-lr] rotate-180"
                }
              `}
            >
              CARTLY OFFICIAL PASS
            </div>

            <Sparkles className="w-4 h-4 shrink-0" />
          </div>

          {/* MAIN */}

          <div
            className={`
              ${theme.body}
              relative
              flex-1
              min-w-0
              min-h-0
              overflow-hidden
              flex
              flex-col
              justify-between
              ${
                isVertical
                  ? "p-[5%]"
                  : "p-[3.7%]"
              }
            `}
          >
            <TypeVisual activeType={activeType} />

            {/* HEADER */}

            <div className="relative z-10 flex justify-between items-start gap-3">
              <div className="min-w-0 flex-1">

                {/* TYPE */}

                <div
                  className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-current/[0.06] border border-current/10 text-[7px] sm:text-[9px] font-black uppercase tracking-widest ${theme.accent}`}
                >
                  <CategoryIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />

                  <span>
                    {cat.label}
                  </span>
                </div>

                {/* ORGANIZER */}

                {cardData?.organizer && (
                  <div className="mt-1 text-[6px] sm:text-[8px] font-bold uppercase tracking-[.18em] opacity-50 truncate">
                    {cardData.organizer}
                  </div>
                )}

                {/* TITLE */}

                <h1 className="text-[clamp(19px,3.5vw,38px)] leading-none font-black tracking-tight mt-1 truncate">
                  {cardData?.title ||
                    cat.label}
                </h1>

                {/* RECEIVER */}

                {cardData?.receiver_name && (
                  <p
                    className={`
                      text-[7px]
                      sm:text-[10px]
                      font-mono
                      font-bold
                      tracking-widest
                      mt-1
                      ${theme.accent}
                      truncate
                    `}
                  >
                    برای: {cardData.receiver_name}
                  </p>
                )}

                {/* SENDER */}

                {cardData?.sender_name && (
                  <p className="text-[6px] sm:text-[8px] font-bold opacity-55 mt-0.5 truncate">
                    از طرف: {cardData.sender_name}
                  </p>
                )}
              </div>

              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl border border-current/10 flex items-center justify-center shrink-0 bg-black/[.03]">
                <CategoryIcon className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
            </div>

            {/* DESCRIPTION */}

            {cardData?.description && (
              <div className="relative z-10 text-[7px] sm:text-[9px] leading-relaxed opacity-65 font-medium line-clamp-2 max-w-[85%]">
                {cardData.description}
              </div>
            )}

            {/* SPECIAL TYPE CONTENT */}

            {activeType === "flight" && (
              <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-5 my-1">
                <span className="font-mono font-black text-sm sm:text-xl">
                  {cardData?.origin || "THR"}
                </span>

                <Plane className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 rotate-90" />

                <span className="font-mono font-black text-sm sm:text-xl">
                  {cardData?.destination || "DXB"}
                </span>
              </div>
            )}

            {activeType === "cinema" && (
              <div className="relative z-10 flex items-center gap-2 text-[9px] sm:text-xs font-black">
                <Clapperboard className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>
                  SCREEN {cardData?.section || "IMAX 01"}
                </span>
              </div>
            )}

            {activeType === "concert" && (
              <div className="relative z-10 flex items-center gap-2 text-[9px] sm:text-xs font-black">
                <Mic2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>LIVE PERFORMANCE</span>
              </div>
            )}

            {activeType === "football" && (
              <div className="relative z-10 flex items-center gap-2 text-[9px] sm:text-xs font-black">
                <Goal className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>VIP MATCH ACCESS</span>
              </div>
            )}

            {/* INFO GRID */}

            <div
              className={`
                relative
                z-10
                grid
                ${
                  isVertical
                    ? "grid-cols-2"
                    : "grid-cols-3"
                }
                gap-x-3
                sm:gap-x-5
                gap-y-2
                border-y
                border-current/10
                py-2
                sm:py-3
              `}
            >
              <InfoItem
                icon={<CalendarDays />}
                label="تاریخ"
                value={jalaliDate}
                theme={theme}
              />

              <InfoItem
                icon={<Clock3 />}
                label="ساعت"
                value={cardData?.event_time}
                theme={theme}
              />

              <InfoItem
                icon={<MapPin />}
                label="مکان"
                value={cardData?.location}
                theme={theme}
              />

              <InfoItem
                icon={<User />}
                label="گیرنده"
                value={cardData?.receiver_name}
                theme={theme}
              />

              <InfoItem
                icon={<Send />}
                label="فرستنده"
                value={cardData?.sender_name}
                theme={theme}
              />

              <InfoItem
                icon={<Phone />}
                label="تماس"
                value={cardData?.phone}
                theme={theme}
              />

              {cardData?.section && (
                <InfoItem
                  icon={<Ticket />}
                  label="بخش"
                  value={cardData.section}
                  theme={theme}
                />
              )}

              {cardData?.seat && (
                <InfoItem
                  icon={<Armchair />}
                  label="صندلی"
                  value={cardData.seat}
                  theme={theme}
                />
              )}

              {cardData?.gate && (
                <InfoItem
                  icon={<Hash />}
                  label="گیت"
                  value={cardData.gate}
                  theme={theme}
                />
              )}
            </div>

            {/* MESSAGE */}

            <MessageBox
              message={cardData?.message}
              theme={theme}
            />

            {/* FOOTER */}

            <div className="relative z-10 flex items-end justify-between gap-3">

              <div className="min-w-0">
                <span
                  className={`
                    text-[6px]
                    sm:text-[8px]
                    font-black
                    tracking-widest
                    uppercase
                    block
                    ${theme.accent}
                  `}
                >
                  CARTLY CARD
                </span>

                <span className="text-[7px] sm:text-[9px] font-black font-mono truncate block">
                  {cardData?.slug
                    ? `/${cardData.slug}`
                    : ticketId}
                </span>
              </div>

              <div className="shrink-0">
                <div className="w-16 sm:w-28 h-3 sm:h-5 bg-[repeating-linear-gradient(90deg,currentColor,currentColor_2px,transparent_2px,transparent_4px)] opacity-60" />

                <span className="text-[5px] sm:text-[7px] font-mono tracking-widest block text-right">
                  {ticketId}
                </span>
              </div>
            </div>
          </div>

          {/* PERFORATION */}

          <div
            className={`
              relative
              bg-transparent
              shrink-0
              ${
                isVertical
                  ? "w-full h-[2px] border-t border-dashed border-slate-300"
                  : "w-[2px] h-full border-l border-dashed border-slate-300"
              }
            `}
          >
            <PunchHoles vertical={isVertical} />
          </div>

          {/* QR STUB */}

          <div
            className={`
              ${theme.stub}
              shrink-0
              flex
              items-center
              justify-between
              text-center
              ${
                isVertical
                  ? "w-full h-[25%] min-h-[125px] flex-row px-[6%] py-[3%]"
                  : "w-[24%] min-w-[170px] h-full flex-col p-[3%]"
              }
            `}
          >
            <div>
              <span className="text-[6px] sm:text-[8px] font-mono tracking-widest uppercase opacity-70">
                VERIFICATION ID
              </span>

              <span className="text-[8px] sm:text-xs font-mono font-black block">
                {ticketId}
              </span>
            </div>

            <div className="bg-white p-1.5 sm:p-2 rounded-xl sm:rounded-2xl shadow-xl shrink-0">
              <img
                src={
                  cardData?.qr_code ||
                  `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
                    ticketUrl
                  )}`
                }
                alt="QR"
                className="
                  w-[65px]
                  h-[65px]
                  sm:w-[100px]
                  sm:h-[100px]
                  md:w-[115px]
                  md:h-[115px]
                  object-contain
                "
              />
            </div>

            <span className="text-[6px] sm:text-[8px] font-bold tracking-widest uppercase opacity-80">
              ✦ SCAN FOR ENTRY ✦
            </span>
          </div>
        </div>

        {/* =================================================
            BACK
        ================================================= */}

        <div
          ref={backRef}
          className={`
            absolute
            inset-0
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
            overflow-hidden
            bg-slate-950
            text-white
            border
            border-emerald-500/20
            ${
              isVertical
                ? "rounded-[clamp(20px,5vw,34px)]"
                : "rounded-[clamp(18px,3vw,30px)]"
            }
            p-[5%]
            flex
            flex-col
            justify-between
            items-center
          `}
        >
          <div className="flex items-center gap-2 text-center">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />

            <span className="font-mono font-bold text-[7px] sm:text-xs tracking-wider">
              AUTHENTIC DIGITAL CARTLY CARD
            </span>
          </div>

          <div className="text-center opacity-40">
            <Ticket className="w-9 h-9 sm:w-14 sm:h-14 mx-auto" />

            <p className="mt-2 text-[6px] sm:text-[9px] font-mono tracking-[.3em]">
              CARTLY VERIFIED
            </p>
          </div>

          <div className="bg-white p-2 sm:p-4 rounded-2xl sm:rounded-3xl shadow-2xl">
            <img
              src={
                cardData?.qr_code ||
                `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(
                  ticketUrl
                )}`
              }
              alt="Back QR"
              className="
                w-[120px]
                h-[120px]
                sm:w-[180px]
                sm:h-[180px]
                object-contain
              "
            />
          </div>

          <div className="text-center">
            <p className="text-[8px] sm:text-xs font-mono text-slate-400">
              PASS ID: {ticketId}
            </p>

            {cardData?.slug && (
              <p className="mt-1 text-[7px] sm:text-[9px] text-slate-500 font-mono">
                SLUG: {cardData.slug}
              </p>
            )}

            {cardData?.user_id && (
              <p className="mt-1 text-[6px] sm:text-[8px] text-slate-600 font-mono">
                USER: {cardData.user_id}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

function TicketPageContent() {
  const params = useParams();
  const router = useRouter();

  const ticketId =
    (params?.id as string) || "PASS-88402";

  const frontRef =
    useRef<HTMLDivElement>(null);

  const backRef =
    useRef<HTMLDivElement>(null);

  const [cardData, setCardData] =
    useState<CardData | null>(null);

  const [activeType, setActiveType] =
    useState<string>("concert");

  const [selectedThemeId, setSelectedThemeId] =
    useState<string>("emerald");

  const [layout, setLayout] =
    useState<LayoutMode>("horizontal");

  const [isFlipped, setIsFlipped] =
    useState(false);

  const [copied, setCopied] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [fullCardMode, setFullCardMode] =
    useState(false);

  const ticketUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "";

  const qrApiUrl =
    `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(
      ticketUrl
    )}`;

  /* =====================================================
     FETCH CARD
  ===================================================== */

  useEffect(() => {
    async function fetchCard() {
      try {
        setLoading(true);

        const res = await fetch(
          `/api/cards/${ticketId}`,
          {
            cache: "no-store",
          }
        );

        if (!res.ok) {
          throw new Error(
            "Failed to fetch card"
          );
        }

        const data: CardData =
          await res.json();

        setCardData(data);

        /*
          TYPE فقط از API خوانده می‌شود.
          کاربر هیچ دسترسی برای تغییر آن ندارد.
        */

        if (data.type) {
          setActiveType(data.type);
        }

        if (data.theme) {
          setSelectedThemeId(data.theme);
        }

        if (data.layout) {
          setLayout(data.layout);
        }
      } catch (error) {
        console.error(
          "Error fetching card:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    if (ticketId) {
      fetchCard();
    }
  }, [ticketId]);

  /* =====================================================
     CURRENT THEME
  ===================================================== */

  const currentTheme =
    themesConfig.find(
      (theme) =>
        theme.id === selectedThemeId
    ) || themesConfig[0];

  /* =====================================================
     UPDATE THEME / LAYOUT
  ===================================================== */

  const updateCardSettings = async (
    newTheme: string,
    newLayout: LayoutMode
  ) => {
    try {
      setSaving(true);

      const res = await fetch(
        `/api/cards/${ticketId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            theme: newTheme,
            layout: newLayout,
          }),
        }
      );

      if (!res.ok) {
        throw new Error(
          "Failed to update card"
        );
      }

      setCardData((prev) =>
        prev
          ? {
              ...prev,
              theme: newTheme,
              layout: newLayout,
            }
          : prev
      );
    } catch (error) {
      console.error(
        "Error updating card:",
        error
      );
    } finally {
      setSaving(false);
    }
  };

  const handleThemeChange = (
    themeId: string
  ) => {
    setSelectedThemeId(themeId);

    updateCardSettings(
      themeId,
      layout
    );
  };

  const handleLayoutChange = (
    newLayout: LayoutMode
  ) => {
    setLayout(newLayout);

    updateCardSettings(
      selectedThemeId,
      newLayout
    );
  };

  /* =====================================================
     COPY
  ===================================================== */

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        ticketUrl
      );

      setCopied(true);

      setTimeout(
        () => setCopied(false),
        2000
      );
    } catch (error) {
      console.error(
        "Copy failed",
        error
      );
    }
  };

  /* =====================================================
     DOWNLOAD CARD
  ===================================================== */

  const handleDownloadTicket =
    async () => {
      const targetRef =
        isFlipped
          ? backRef
          : frontRef;

      if (!targetRef.current) return;

      try {
        const dataUrl =
          await toPng(
            targetRef.current,
            {
              cacheBust: true,
              pixelRatio: 2,
            }
          );

        const link =
          document.createElement(
            "a"
          );

        link.download =
          `cartly-card-${ticketId}.png`;

        link.href = dataUrl;

        link.click();
      } catch (err) {
        console.error(
          "Failed to download image",
          err
        );
      }
    };

  /* =====================================================
     DOWNLOAD QR
  ===================================================== */

  const handleDownloadQrOnly =
    async () => {
      try {
        const response =
          await fetch(qrApiUrl);

        const blob =
          await response.blob();

        const url =
          window.URL.createObjectURL(
            blob
          );

        const link =
          document.createElement(
            "a"
          );

        link.href = url;

        link.download =
          `cartly-qr-${ticketId}.png`;

        document.body.appendChild(
          link
        );

        link.click();

        document.body.removeChild(
          link
        );

        window.URL.revokeObjectURL(
          url
        );
      } catch (error) {
        console.error(
          "Failed to download QR code",
          error
        );
      }
    };

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/40 to-slate-100 text-slate-800 flex items-center justify-center font-mono text-sm">
        در حال دریافت اطلاعات کارت...
      </div>
    );
  }

  /* =====================================================
     CATEGORY ICON
  ===================================================== */

  const ActiveCategoryIcon =
    categoriesConfig[activeType]
      ?.icon ||
    categoriesConfig.concert.icon;

  const categoryLabel =
    categoriesConfig[activeType]
      ?.label ||
    activeType;

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between p-4 sm:p-8 font-sans selection:bg-emerald-500 selection:text-white">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 mb-6 bg-white/80 p-4 rounded-2xl border border-slate-200/80 shadow-sm backdrop-blur-md">

        {/* TYPE - READ ONLY */}

        <div className="flex items-center gap-2">

          <span className="text-xs font-mono text-slate-500">
            نوع کارت:
          </span>

          <div className="flex items-center gap-2 bg-slate-100 text-emerald-800 px-3 py-1.5 rounded-xl border border-slate-200 select-none cursor-not-allowed">

            <ActiveCategoryIcon className="w-4 h-4 text-emerald-600" />

            <span className="text-xs font-bold">
              {categoryLabel}
            </span>

            <Lock className="w-3 h-3 text-slate-400 mr-1" />
          </div>
        </div>

        {/* CONTROLS */}

        <div className="flex flex-wrap items-center gap-2">

          {/* LAYOUT */}

          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">

            <button
              onClick={() =>
                handleLayoutChange(
                  "horizontal"
                )
              }
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                layout === "horizontal"
                  ? "bg-white text-emerald-700 shadow-sm border border-slate-200"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <MoveHorizontal className="w-3.5 h-3.5" />
              افقی
            </button>

            <button
              onClick={() =>
                handleLayoutChange(
                  "vertical"
                )
              }
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                layout === "vertical"
                  ? "bg-white text-emerald-700 shadow-sm border border-slate-200"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <MoveVertical className="w-3.5 h-3.5" />
              عمودی
            </button>
          </div>

          {/* FLIP */}

          <button
            onClick={() =>
              setIsFlipped(
                !isFlipped
              )
            }
            className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 rounded-xl text-xs font-bold transition-all border border-slate-200 shadow-sm"
          >
            <RotateCw className="w-3.5 h-3.5 text-slate-500" />
            چرخش کارت
          </button>

          {/* DOWNLOAD */}

          <button
            onClick={
              handleDownloadTicket
            }
            className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 rounded-xl text-xs font-bold transition-all border border-slate-200 shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            دانلود عکس کارت
          </button>

          {/* FULL MODE */}

          <button
            onClick={() =>
              setFullCardMode(
                !fullCardMode
              )
            }
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border shadow-sm ${
              fullCardMode
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
            }`}
          >
            {fullCardMode ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                خروج از حالت تمام‌کارت
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                حالت تمام‌کارت
              </>
            )}
          </button>
        </div>
      </div>

      {/* =================================================
          MAIN
      ================================================= */}

      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col md:flex-row items-center justify-center gap-8 my-auto py-4">

        {/* CARD */}

        <div className="flex-1 w-full flex items-center justify-center p-2">

          <Dynamic3DTicket
            cardData={cardData}
            activeType={activeType}
            theme={currentTheme}
            ticketId={ticketId}
            ticketUrl={ticketUrl}
            isFlipped={isFlipped}
            layout={layout}
            frontRef={frontRef}
            backRef={backRef}
          />

        </div>

        {/* SIDE PANEL */}

        {!fullCardMode && (
          <div className="w-full md:w-80 shrink-0 bg-white/90 border border-slate-200/80 rounded-3xl p-6 shadow-xl shadow-slate-200/50 backdrop-blur-md flex flex-col items-center text-center gap-5">

            <div className="flex items-center gap-2 text-slate-700">

              <QrCode className="w-5 h-5 text-emerald-600" />

              <h3 className="font-bold text-sm">
                اسکن و اعتبارسنجی
              </h3>

            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70 shadow-inner">

              <img
                src={
                  cardData?.qr_code ||
                  qrApiUrl
                }
                alt="QR Code Ticket"
                className="w-44 h-44 rounded-lg object-contain mx-auto"
              />

              <span className="text-[10px] font-mono font-bold text-slate-400 mt-2 block tracking-wider">
                ID: {ticketId}
              </span>
            </div>

            <div className="w-full flex flex-col gap-2.5">

              <button
                onClick={
                  handleDownloadQrOnly
                }
                className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 px-4 rounded-xl text-xs font-bold transition-all border border-slate-200"
              >
                <Download className="w-4 h-4 text-slate-600" />
                دانلود کیوارکد
              </button>

              <button
                onClick={handleCopy}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-4 rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-600/20"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    لینک کپی شد
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    اشتراک‌گذاری کارت
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =================================================
          THEME PICKER
      ================================================= */}

      {!fullCardMode && (
        <div className="max-w-7xl mx-auto w-full mt-6 bg-white/80 p-4 rounded-2xl border border-slate-200/80 shadow-sm backdrop-blur-md">

          <div className="flex items-center justify-between mb-3">

            <div className="flex items-center gap-2 text-xs font-bold text-slate-600">

              <Palette className="w-4 h-4 text-emerald-600" />

              <span>
                انتخاب تم رنگی کارت:
              </span>
            </div>

            {saving && (
              <span className="text-[10px] font-mono text-emerald-600 animate-pulse">
                در حال ذخیره‌سازی تغییرات...
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-300">

            {themesConfig.map(
              (themeItem) => (
                <button
                  key={themeItem.id}
                  onClick={() =>
                    handleThemeChange(
                      themeItem.id
                    )
                  }
                  className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border text-xs transition-all ${
                    selectedThemeId ===
                    themeItem.id
                      ? "border-emerald-500 bg-emerald-50/80 text-emerald-950 font-bold shadow-sm ring-2 ring-emerald-500/20"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  <span
                    className={`w-3 h-3 rounded-full ${themeItem.spine}`}
                  />

                  <span>
                    {themeItem.label}
                  </span>
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 text-slate-600 flex items-center justify-center font-mono text-sm">
          Loading...
        </div>
      }
    >
      <TicketPageContent />
    </Suspense>
  );
}

