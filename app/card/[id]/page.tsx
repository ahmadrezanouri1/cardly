"use client";

import {
  useState,
  useEffect,
  useRef,
  Suspense,
} from "react";

import {
  useParams,
  useSearchParams,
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
  ChevronDown,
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
} from "lucide-react";

type LayoutMode = "horizontal" | "vertical";

/* =========================================================
   CATEGORY CONFIG
========================================================= */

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

/* =========================================================
   40 THEMES
========================================================= */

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
   PUNCH HOLES
========================================================= */

function PunchHoles({
  vertical,
}: {
  vertical: boolean;
}) {
  const count = vertical ? 12 : 16;

  return (
    <div
      className={
        vertical
          ? "absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between px-2 pointer-events-none z-30"
          : "absolute top-0 bottom-0 left-1/2 -translate-x-1/2 flex flex-col justify-between py-2 pointer-events-none z-30"
      }
    >
      {Array.from({ length: count }).map((_, index) => (
        <span
          key={index}
          className="
            block
            w-[13px]
            h-[13px]
            sm:w-[15px]
            sm:h-[15px]
            rounded-full
            bg-transparent
            border-2
            border-slate-300/70
            shadow-[inset_0_0_0_2px_rgba(255,255,255,.75)]
          "
        />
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
}: any) {
  return (
    <div className="min-w-0">
      <div
        className={`flex items-center gap-1 text-[7px] sm:text-[8px] font-black tracking-widest uppercase ${theme.accent}`}
      >
        <span className="[&>svg]:w-3 [&>svg]:h-3">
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
}: any) {
  const [transformStyle, setTransformStyle] =
    useState("");

  const cat =
    categoriesConfig[activeType] ||
    categoriesConfig.concert;

  const CategoryIcon = cat.icon;

  const isVertical =
    layout === "vertical";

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
            border-black/5
            shadow-[0_25px_70px_rgba(0,0,0,.24)]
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
            <div
              className="
                w-7 h-7
                sm:w-8 sm:h-8
                rounded-xl
                bg-emerald-400
                text-black
                font-black
                flex
                items-center
                justify-center
                shadow-lg
                shrink-0
              "
            >
              C
            </div>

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
              CARDLY OFFICIAL PASS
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
                  : "p-[4%]"
              }
            `}
          >
            <TypeVisual
              activeType={activeType}
            />

            {/* HEADER */}

            <div className="relative z-10 flex justify-between items-start gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[7px] sm:text-[9px] font-black uppercase tracking-widest opacity-70">
                  <CategoryIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />

                  <span className="truncate">
                    {cardData?.organizer ||
                      cat.defaultBadge}
                  </span>
                </div>

                <h1 className="text-[clamp(19px,3.5vw,38px)] leading-none font-black uppercase tracking-tight mt-1 truncate">
                  {cardData?.title ||
                    activeType.toUpperCase()}
                </h1>

                <p
                  className={`
                    text-[7px]
                    sm:text-[10px]
                    font-mono
                    font-bold
                    tracking-widest
                    uppercase
                    ${theme.accent}
                    truncate
                  `}
                >
                  {cardData?.receiver_name
                    ? `PASS FOR: ${cardData.receiver_name}`
                    : "VIP ACCESS TICKET"}
                </p>
              </div>

              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl border border-current/10 flex items-center justify-center shrink-0 bg-black/[.03]">
                <CategoryIcon className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
            </div>

            {/* FLIGHT */}

            {activeType === "flight" && (
              <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-5 my-1">
                <span className="font-mono font-black text-sm sm:text-xl">
                  {cardData?.origin || "THR"}
                </span>

                <Plane className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 rotate-90" />

                <span className="font-mono font-black text-sm sm:text-xl">
                  {cardData?.destination ||
                    "DXB"}
                </span>
              </div>
            )}

            {/* CINEMA */}

            {activeType === "cinema" && (
              <div className="relative z-10 flex items-center gap-2 text-[9px] sm:text-xs font-black">
                <Clapperboard className="w-3.5 h-3.5 sm:w-4 sm:h-4" />

                <span>
                  SCREEN{" "}
                  {cardData?.section ||
                    "IMAX 01"}
                </span>
              </div>
            )}

            {/* CONCERT */}

            {activeType === "concert" && (
              <div className="relative z-10 flex items-center gap-2 text-[9px] sm:text-xs font-black">
                <Mic2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />

                <span>
                  LIVE PERFORMANCE
                </span>
              </div>
            )}

            {/* FOOTBALL */}

            {activeType === "football" && (
              <div className="relative z-10 flex items-center gap-2 text-[9px] sm:text-xs font-black">
                <Goal className="w-3.5 h-3.5 sm:w-4 sm:h-4" />

                <span>
                  VIP MATCH ACCESS
                </span>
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
                sm:py-4
              `}
            >
              <InfoItem
                icon={<CalendarDays />}
                label={
                  activeType === "flight"
                    ? "DEPARTURE"
                    : "DATE"
                }
                value={
                  cardData?.event_date ||
                  "JUN 20, 2026"
                }
                theme={theme}
              />

              <InfoItem
                icon={<Clock3 />}
                label={
                  activeType === "flight"
                    ? "BOARDING"
                    : "TIME"
                }
                value={
                  cardData?.event_time ||
                  "08:30 PM"
                }
                theme={theme}
              />

              <InfoItem
                icon={<Ticket />}
                label={
                  activeType === "flight"
                    ? "FLIGHT"
                    : activeType === "cinema"
                    ? "SCREEN"
                    : "SECTION"
                }
                value={
                  cardData?.flight_number ||
                  cardData?.section ||
                  "A-12"
                }
                theme={theme}
              />

              <InfoItem
                icon={<MapPin />}
                label={
                  activeType === "flight"
                    ? "GATE"
                    : "VENUE"
                }
                value={
                  cardData?.gate ||
                  cardData?.location ||
                  "MAIN HALL"
                }
                theme={theme}
              />

              <InfoItem
                icon={<Armchair />}
                label="SEAT"
                value={
                  cardData?.seat || "22B"
                }
                theme={theme}
              />

              <InfoItem
                icon={<ShieldCheck />}
                label="STATUS"
                value="CONFIRMED"
                theme={theme}
              />
            </div>

            {/* LOCATION */}

            <div className="relative z-10 flex items-center justify-between gap-3">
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
                  LOCATION / VENUE
                </span>

                <span className="text-[8px] sm:text-[10px] font-black font-mono truncate block">
                  {cardData?.location ||
                    "TEHRAN INTERNATIONAL"}
                </span>
              </div>

              <div className="shrink-0">
                <div className="w-16 sm:w-28 h-3 sm:h-5 bg-[repeating-linear-gradient(90deg,currentColor,currentColor_2px,transparent_2px,transparent_4px)] opacity-60" />

                <span className="text-[5px] sm:text-[7px] font-mono tracking-widest block text-right">
                  839201938201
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
            <PunchHoles
              vertical={isVertical}
            />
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
                src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
                  ticketUrl
                )}`}
                alt="QR"
                className="
                  w-[65px]
                  h-[65px]
                  sm:w-[100px]
                  sm:h-[100px]
                  md:w-[115px]
                  md:h-[115px]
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
              AUTHENTIC DIGITAL CARDLY TICKET
            </span>
          </div>

          <div className="text-center opacity-40">
            <Ticket className="w-9 h-9 sm:w-14 sm:h-14 mx-auto" />

            <p className="mt-2 text-[6px] sm:text-[9px] font-mono tracking-[.3em]">
              CARDLY VERIFIED
            </p>
          </div>

          <div className="bg-white p-2 sm:p-4 rounded-2xl sm:rounded-3xl shadow-2xl">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(
                ticketUrl
              )}`}
              alt="Back QR"
              className="
                w-[120px]
                h-[120px]
                sm:w-[180px]
                sm:h-[180px]
                md:w-[220px]
                md:h-[220px]
              "
            />
          </div>

          <span className="text-[7px] sm:text-[9px] font-mono text-slate-400">
            ID: {ticketId}
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

function CardlyPageContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const id =
    (params?.id as string) ||
    "CRD-9021";

  const frontRef =
    useRef<HTMLDivElement | null>(null);

  const backRef =
    useRef<HTMLDivElement | null>(null);

  const [cardData, setCardData] =
    useState<any>(null);

  const [activeType, setActiveType] =
    useState(
      searchParams?.get("type") ||
        "concert"
    );

  const [activeThemeId, setActiveThemeId] =
    useState(
      searchParams?.get("theme") ||
        "emerald"
    );

  const [layout, setLayout] =
    useState<LayoutMode>("horizontal");

  const [isFlipped, setIsFlipped] =
    useState(false);

  const [copied, setCopied] =
    useState(false);

  const [downloading, setDownloading] =
    useState(false);

  const [themeOpen, setThemeOpen] =
    useState(false);

  /* =======================================================
     FETCH CARD
  ======================================================= */

  useEffect(() => {
    async function fetchCard() {
      try {
        const res = await fetch(
          `/api/card?id=${encodeURIComponent(
            id
          )}`,
          {
            cache: "no-store",
          }
        );

        if (!res.ok) return;

        const json =
          await res.json();

        const fetchedData =
          Array.isArray(json.data)
            ? json.data[0]
            : json.data || json;

        if (fetchedData) {
          setCardData(
            fetchedData
          );

          if (
            fetchedData.type &&
            categoriesConfig[
              fetchedData.type
            ]
          ) {
            setActiveType(
              fetchedData.type
            );
          }
        }
      } catch (error) {
        console.error(error);
      }
    }

    fetchCard();
  }, [id]);

  /* =======================================================
     CONFIG
  ======================================================= */

  const activeTheme =
    themesConfig.find(
      (theme) =>
        theme.id ===
        activeThemeId
    ) ||
    themesConfig[0];

  const ticketUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://cardly.ir/c/${id}`;

  /* =======================================================
     TYPE
  ======================================================= */

  const handleTypeChange = (
    typeId: string
  ) => {
    setActiveType(typeId);
    setIsFlipped(false);

    const p =
      new URLSearchParams(
        window.location.search
      );

    p.set("type", typeId);

    router.push(
      `?${p.toString()}`,
      {
        scroll: false,
      }
    );
  };

  /* =======================================================
     THEME
  ======================================================= */

  const handleThemeChange = (
    themeId: string
  ) => {
    setActiveThemeId(themeId);
    setThemeOpen(false);

    const p =
      new URLSearchParams(
        window.location.search
      );

    p.set("theme", themeId);

    router.push(
      `?${p.toString()}`,
      {
        scroll: false,
      }
    );
  };

  /* =======================================================
     COPY
  ======================================================= */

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
      console.error(error);
    }
  };

  /* =======================================================
     DOWNLOAD ELEMENT
  ======================================================= */

  const downloadElement = async (
    element: HTMLElement,
    filename: string
  ) => {
    const dataUrl =
      await toPng(element, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor:
          "transparent",
        skipFonts: false,
      });

    const a =
      document.createElement("a");

    a.download = filename;
    a.href = dataUrl;
    a.click();
  };

  /* =======================================================
     DOWNLOAD BOTH
  ======================================================= */

  const downloadBothSides =
    async () => {
      if (
        !frontRef.current ||
        !backRef.current
      ) {
        return;
      }

      try {
        setDownloading(true);

        /*
         * IMPORTANT:
         * We capture refs directly.
         * Therefore downloading both sides
         * no longer depends on flip state.
         */

        await downloadElement(
          frontRef.current,
          `Cardly-${id}-front.png`
        );

        await new Promise(
          (resolve) =>
            setTimeout(
              resolve,
              250
            )
        );

        await downloadElement(
          backRef.current,
          `Cardly-${id}-back.png`
        );
      } catch (error) {
        console.error(
          "Download error:",
          error
        );
      } finally {
        setDownloading(false);
      }
    };

  /* =======================================================
     LAYOUT
  ======================================================= */

  const changeLayout = (
    mode: LayoutMode
  ) => {
    setLayout(mode);
    setIsFlipped(false);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div
      dir="rtl"
      className="
        min-h-screen
        bg-slate-50
        text-slate-900
        overflow-x-hidden
      "
    >
      {/* =================================================
          HEADER
      ================================================= */}

      <header className="
        border-b
        border-emerald-100
        bg-white/95
        backdrop-blur-xl
        sticky
        top-0
        z-50
      ">
        <div className="
          max-w-7xl
          mx-auto
          px-3
          sm:px-6
          py-3
        ">
          <div className="
            flex
            items-center
            justify-between
            gap-3
          ">
            <div className="
              flex
              items-center
              gap-2
            ">
              <div className="
                w-8
                h-8
                sm:w-9
                sm:h-9
                bg-emerald-500
                rounded-xl
                sm:rounded-2xl
                flex
                items-center
                justify-center
                font-black
                text-black
                shadow-lg
              ">
                C
              </div>

              <span className="
                font-black
                text-lg
                sm:text-xl
                tracking-wider
              ">
                CARDLY
              </span>
            </div>

            <div className="
              flex
              items-center
              gap-1.5
              sm:gap-2
            ">
              <button
                onClick={handleCopy}
                className="
                  flex
                  items-center
                  gap-1.5
                  bg-slate-50
                  hover:bg-emerald-50
                  border
                  border-slate-200
                  px-2.5
                  sm:px-3
                  py-2
                  rounded-xl
                  text-xs
                  font-bold
                  transition
                "
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" />
                )}

                <span className="hidden sm:block">
                  {copied
                    ? "کپی شد"
                    : "اشتراک‌گذاری"}
                </span>
              </button>

              <button
                onClick={
                  downloadBothSides
                }
                disabled={
                  downloading
                }
                className="
                  flex
                  items-center
                  gap-1.5
                  bg-emerald-500
                  hover:bg-emerald-400
                  text-black
                  px-3
                  sm:px-3.5
                  py-2
                  rounded-xl
                  text-xs
                  font-black
                  transition
                  shadow-lg
                  disabled:opacity-50
                "
              >
                <Download className="w-3.5 h-3.5" />

                <span className="hidden sm:block">
                  {downloading
                    ? "در حال دریافت..."
                    : "دانلود دو طرف"}
                </span>
              </button>
            </div>
          </div>

          {/* TYPE NAV */}

          <div className="
            flex
            items-center
            gap-1.5
            overflow-x-auto
            py-2
            scrollbar-none
          ">
            {Object.values(
              categoriesConfig
            ).map((cat: any) => {
              const Icon =
                cat.icon;

              const active =
                activeType ===
                cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() =>
                    handleTypeChange(
                      cat.id
                    )
                  }
                  className={`
                    flex
                    items-center
                    gap-1.5
                    px-3
                    py-1.5
                    rounded-full
                    text-xs
                    font-bold
                    shrink-0
                    transition
                    ${
                      active
                        ? "bg-emerald-500 text-black shadow-md"
                        : "bg-slate-50 text-slate-600 hover:bg-emerald-50"
                    }
                  `}
                >
                  <Icon className="w-3.5 h-3.5" />

                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* =================================================
          MAIN
      ================================================= */}

      <main className="
        w-full
        max-w-7xl
        mx-auto
        px-3
        sm:px-6
        py-4
        sm:py-6
      ">
        {/* TOOLBAR */}

        <div className="
          flex
          flex-wrap
          items-center
          justify-between
          gap-2
          sm:gap-3
          mb-4
          sm:mb-6
        ">
          {/* THEME */}

          <div className="relative">
            <button
              onClick={() =>
                setThemeOpen(
                  !themeOpen
                )
              }
              className="
                flex
                items-center
                gap-1.5
                sm:gap-2
                bg-white
                border
                border-slate-200
                hover:border-emerald-300
                px-3
                sm:px-3.5
                py-2
                rounded-xl
                text-[10px]
                sm:text-xs
                font-bold
                shadow-sm
              "
            >
              <Sparkles className="
                w-3.5
                h-3.5
                sm:w-4
                sm:h-4
                text-emerald-500
              " />

              <span>
                استایل:
              </span>

              <span className="text-emerald-600">
                {activeTheme.label}
              </span>

              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {themeOpen && (
              <>
                <div
                  className="
                    fixed
                    inset-0
                    z-40
                  "
                  onClick={() =>
                    setThemeOpen(
                      false
                    )
                  }
                />

                <div className="
                  absolute
                  top-full
                  right-0
                  sm:left-0
                  sm:right-auto
                  mt-2
                  w-[280px]
                  max-h-[320px]
                  overflow-y-auto
                  bg-white
                  border
                  border-slate-200
                  rounded-2xl
                  shadow-2xl
                  p-2
                  z-50
                ">
                  <div className="
                    grid
                    grid-cols-2
                    gap-1
                  ">
                    {themesConfig.map(
                      (theme) => {
                        const active =
                          activeThemeId ===
                          theme.id;

                        return (
                          <button
                            key={
                              theme.id
                            }
                            onClick={() =>
                              handleThemeChange(
                                theme.id
                              )
                            }
                            className={`
                              text-right
                              px-3
                              py-2
                              rounded-xl
                              text-xs
                              font-bold
                              transition
                              ${
                                active
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "hover:bg-slate-50 text-slate-700"
                              }
                            `}
                          >
                            <div className="
                              flex
                              items-center
                              gap-2
                            ">
                              <span
                                className={`
                                  w-4
                                  h-4
                                  rounded-full
                                  shrink-0
                                  ${theme.spine}
                                `}
                              />

                              {
                                theme.label
                              }
                            </div>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* ORIENTATION */}

          <div className="
            flex
            items-center
            bg-slate-100
            border
            border-slate-200
            p-1
            rounded-2xl
          ">
            <button
              onClick={() =>
                changeLayout(
                  "horizontal"
                )
              }
              title="افقی"
              className={`
                flex
                items-center
                gap-1.5
                px-2.5
                sm:px-3
                py-2
                rounded-xl
                text-[10px]
                sm:text-xs
                font-bold
                transition
                ${
                  layout ===
                  "horizontal"
                    ? "bg-emerald-500 text-black shadow-sm"
                    : "text-slate-500"
                }
              `}
            >
              <MoveHorizontal className="w-4 h-4" />

              <span>
                افقی
              </span>
            </button>

            <button
              onClick={() =>
                changeLayout(
                  "vertical"
                )
              }
              title="عمودی"
              className={`
                flex
                items-center
                gap-1.5
                px-2.5
                sm:px-3
                py-2
                rounded-xl
                text-[10px]
                sm:text-xs
                font-bold
                transition
                ${
                  layout ===
                  "vertical"
                    ? "bg-emerald-500 text-black shadow-sm"
                    : "text-slate-500"
                }
              `}
            >
              <MoveVertical className="w-4 h-4" />

              <span>
                عمودی
              </span>
            </button>
          </div>

          {/* FLIP */}

          <button
            onClick={() =>
              setIsFlipped(
                !isFlipped
              )
            }
            className="
              flex
              items-center
              gap-2
              bg-white
              hover:bg-emerald-50
              border
              border-slate-200
              hover:border-emerald-300
              px-3
              sm:px-4
              py-2
              rounded-xl
              text-[10px]
              sm:text-xs
              font-bold
              transition
              shadow-sm
            "
          >
            <RotateCw className="
              w-3.5
              h-3.5
              sm:w-4
              sm:h-4
              text-emerald-600
            " />

            <span>
              {isFlipped
                ? "نمایش روی کارت"
                : "چرخاندن کارت"}
            </span>
          </button>
        </div>

        {/* =================================================
            CARD PREVIEW
        ================================================= */}

        <div className="
          w-full
          flex
          justify-center
          items-center
          overflow-visible
          py-3
          sm:py-8
        ">
          <div
            className={`
              w-full
              ${
                layout ===
                "vertical"
                  ? "max-w-[390px]"
                  : "max-w-[900px]"
              }
            `}
          >
            <Dynamic3DTicket
              cardData={cardData}
              activeType={
                activeType
              }
              theme={activeTheme}
              ticketId={id}
              ticketUrl={
                ticketUrl
              }
              isFlipped={
                isFlipped
              }
              layout={layout}
              frontRef={frontRef}
              backRef={backRef}
            />
          </div>
        </div>

        {/* =================================================
            QR PANEL
        ================================================= */}

        <div className="
          w-full
          max-w-md
          mx-auto
          mt-4
          sm:mt-6
          bg-white
          border
          border-slate-200
          rounded-3xl
          p-4
          sm:p-5
          shadow-xl
        ">
          <div className="
            flex
            items-center
            justify-between
            gap-3
          ">
            <div className="
              flex
              items-center
              gap-2
            ">
              <div className="
                w-9
                h-9
                rounded-xl
                bg-emerald-50
                flex
                items-center
                justify-center
              ">
                <QrCode className="
                  w-5
                  h-5
                  text-emerald-600
                " />
              </div>

              <div>
                <div className="
                  text-xs
                  font-black
                ">
                  SCAN & VERIFY
                </div>

                <div className="
                  text-[10px]
                  text-slate-400
                ">
                  استعلام صحت کارت
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                const qrUrl =
                  `https://api.qrserver.com/v1/create-qr-code/?size=800x800&data=${encodeURIComponent(
                    ticketUrl
                  )}`;

                window.open(
                  qrUrl,
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
              className="
                flex
                items-center
                gap-1.5
                bg-emerald-500
                hover:bg-emerald-400
                text-black
                px-3
                py-2
                rounded-xl
                text-[10px]
                font-black
              "
            >
              <Download className="w-3.5 h-3.5" />

              دانلود QR
            </button>
          </div>

          <div className="
            flex
            justify-center
            py-4
          ">
            <div className="
              bg-white
              p-3
              rounded-2xl
              border
              border-slate-100
              shadow-lg
            ">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(
                  ticketUrl
                )}`}
                alt="QR"
                className="
                  w-40
                  h-40
                  sm:w-52
                  sm:h-52
                "
              />
            </div>
          </div>

          <div className="
            flex
            items-center
            gap-2
            bg-slate-50
            border
            border-slate-100
            rounded-xl
            p-2
          ">
            <span className="
              text-[9px]
              sm:text-[10px]
              font-mono
              text-slate-500
              truncate
              flex-1
              dir-ltr
            ">
              {ticketUrl}
            </span>

            <button
              onClick={handleCopy}
              className="
                p-1.5
                rounded-lg
                hover:bg-white
                text-emerald-600
              "
            >
              {copied ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="
            flex
            items-center
            gap-2
            mt-3
            text-[10px]
            text-emerald-700
            bg-emerald-50
            border
            border-emerald-100
            px-3
            py-2
            rounded-xl
          ">
            <ShieldCheck className="
              w-4
              h-4
              shrink-0
            " />

            اطلاعات کارت با دیتابیس همگام است.
          </div>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function DynamicCardlyPage() {
  return (
    <Suspense
      fallback={
        <div className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-slate-50
          text-slate-500
          font-bold
        ">
          در حال دریافت کارت...
        </div>
      }
    >
      <CardlyPageContent />
    </Suspense>
  );
}