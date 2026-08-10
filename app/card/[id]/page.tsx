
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
  ArrowDown,
  ArrowRight,
  MoveHorizontal,
  MoveVertical,
  ChevronDown,
  MapPin,
  CalendarDays,
  Clock3,
  Armchair,
  PlaneTakeoff,
  Clapperboard,
  Goal,
  Mic2,
  PartyPopper,
  Gem,
  Star,
  Camera,
  Users,
  Utensils,
} from "lucide-react";


// ======================================================
// TYPES
// ======================================================

type LayoutMode = "horizontal" | "vertical";


// ======================================================
// CATEGORY CONFIG
// ======================================================

const categoriesConfig: Record<string, any> = {
  flight: {
    id: "flight",
    label: "پرواز",
    icon: Plane,
    defaultBadge: "EMIRATES BOARDING PASS",
    color: "emerald",
  },

  concert: {
    id: "concert",
    label: "کنسرت",
    icon: Music,
    defaultBadge: "LIVE CONCERT PASS",
    color: "purple",
  },

  football: {
    id: "football",
    label: "فوتبال",
    icon: Trophy,
    defaultBadge: "MATCH VIP TICKET",
    color: "green",
  },

  cinema: {
    id: "cinema",
    label: "سینما",
    icon: Film,
    defaultBadge: "IMAX MOVIE PASS",
    color: "red",
  },

  membership: {
    id: "membership",
    label: "عضویت",
    icon: Crown,
    defaultBadge: "VIP ACCESS CARD",
    color: "gold",
  },

  theater: {
    id: "theater",
    label: "تئاتر",
    icon: Drama,
    defaultBadge: "ROYAL SHOW PASS",
    color: "purple",
  },

  wedding: {
    id: "wedding",
    label: "عروسی",
    icon: Heart,
    defaultBadge: "SPECIAL INVITATION",
    color: "rose",
  },

  party: {
    id: "party",
    label: "جشن / تولد",
    icon: Cake,
    defaultBadge: "GUEST ENTRY PASS",
    color: "pink",
  },
};


// ======================================================
// 40 CARD THEMES
// ======================================================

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


// ======================================================
// TYPE-SPECIFIC VISUAL
// ======================================================

function TypeVisual({
  activeType,
  theme,
}: {
  activeType: string;
  theme: any;
}) {
  const common =
    "absolute opacity-[0.07] pointer-events-none";

  switch (activeType) {
    case "flight":
      return (
        <>
          <PlaneTakeoff
            className={`${common} w-52 h-52 -right-8 -bottom-12 rotate-[-18deg]`}
          />
          <div className="absolute right-5 bottom-5 text-[8px] font-mono tracking-[0.3em] opacity-30">
            BOARDING • GATE • DEPARTURE
          </div>
        </>
      );

    case "concert":
      return (
        <>
          <Music
            className={`${common} w-56 h-56 right-0 bottom-[-25px] rotate-12`}
          />
          <div className="absolute right-5 bottom-5 text-[8px] font-mono tracking-[0.3em] opacity-30">
            LIVE • SOUND • STAGE
          </div>
        </>
      );

    case "football":
      return (
        <>
          <Goal
            className={`${common} w-60 h-60 right-[-20px] bottom-[-35px]`}
          />
          <div className="absolute right-5 bottom-5 text-[8px] font-mono tracking-[0.3em] opacity-30">
            MATCH • STADIUM • KICK OFF
          </div>
        </>
      );

    case "cinema":
      return (
        <>
          <Clapperboard
            className={`${common} w-56 h-56 right-[-5px] bottom-[-30px] rotate-[-8deg]`}
          />
          <div className="absolute right-5 bottom-5 text-[8px] font-mono tracking-[0.3em] opacity-30">
            IMAX • SCREEN • MOVIE
          </div>
        </>
      );

    case "membership":
      return (
        <>
          <Gem
            className={`${common} w-56 h-56 right-0 bottom-[-25px]`}
          />
          <div className="absolute right-5 bottom-5 text-[8px] font-mono tracking-[0.3em] opacity-30">
            MEMBER • VIP • ACCESS
          </div>
        </>
      );

    case "theater":
      return (
        <>
          <Drama
            className={`${common} w-56 h-56 right-0 bottom-[-20px]`}
          />
          <div className="absolute right-5 bottom-5 text-[8px] font-mono tracking-[0.3em] opacity-30">
            STAGE • SHOW • PERFORMANCE
          </div>
        </>
      );

    case "wedding":
      return (
        <>
          <Heart
            className={`${common} w-56 h-56 right-0 bottom-[-20px]`}
          />
          <div className="absolute right-5 bottom-5 text-[8px] font-mono tracking-[0.3em] opacity-30">
            LOVE • FOREVER • TOGETHER
          </div>
        </>
      );

    case "party":
      return (
        <>
          <PartyPopper
            className={`${common} w-56 h-56 right-0 bottom-[-20px] rotate-[-10deg]`}
          />
          <div className="absolute right-5 bottom-5 text-[8px] font-mono tracking-[0.3em] opacity-30">
            PARTY • CELEBRATION • FUN
          </div>
        </>
      );

    default:
      return null;
  }
}


// ======================================================
// TICKET COMPONENT
// ======================================================

function Dynamic3DTicket({
  cardData,
  activeType,
  theme,
  ticketId,
  ticketUrl,
  isFlipped,
  layout,
  cardCaptureRef,
}: any) {
  const [transformStyle, setTransformStyle] =
    useState("");

  const cat =
    categoriesConfig[activeType] ||
    categoriesConfig.concert;

  const isVertical = layout === "vertical";

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    if (isFlipped) return;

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
      (-y / rect.height) * 8;

    const rotateY =
      (x / rect.width) * 8;

    setTransformStyle(
      `perspective(1400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.025)`
    );
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      className={`
        relative
        ${isVertical
          ? "w-[330px] h-[520px] sm:w-[380px] sm:h-[590px]"
          : "w-full max-w-[850px] aspect-[2.28/1]"
        }
        [perspective:1600px]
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
          transition:
            "transform .45s cubic-bezier(.2,.8,.2,1)",
        }}
        className="
          relative
          w-full
          h-full
          [transform-style:preserve-3d]
          cursor-pointer
        "
      >

        {/* ==================================================
            FRONT
        ================================================== */}

        <div
          ref={!isFlipped ? cardCaptureRef : undefined}
          className={`
            absolute inset-0
            [backface-visibility:hidden]
            overflow-hidden
            ${isVertical
              ? "rounded-[34px]"
              : "rounded-[30px]"
            }
            shadow-[0_30px_70px_rgba(0,0,0,.28)]
            border border-black/5
            flex
            ${isVertical
              ? "flex-col"
              : "flex-row"
            }
          `}
        >

          {/* SPINE */}

          <div
            className={`
              ${theme.spine}
              shrink-0
              ${
                isVertical
                  ? "w-full h-[78px] flex-row px-6"
                  : "w-[68px] h-full flex-col py-6"
              }
              flex
              justify-between
              items-center
            `}
          >
            <div className="
              w-8 h-8
              rounded-xl
              bg-emerald-400
              text-black
              font-black
              flex
              items-center
              justify-center
              shadow-lg
            ">
              C
            </div>

            <div
              className={`
                text-[9px]
                font-mono
                tracking-[.22em]
                font-bold
                uppercase
                opacity-80
                ${
                  isVertical
                    ? ""
                    : "[writing-mode:vertical-lr] rotate-180"
                }
              `}
            >
              CARDLY OFFICIAL PASS
            </div>

            <Sparkles className="w-4 h-4" />
          </div>


          {/* MAIN */}

          <div
            className={`
              ${theme.body}
              flex-1
              p-6
              relative
              overflow-hidden
              flex
              flex-col
              justify-between
            `}
          >

            <TypeVisual
              activeType={activeType}
              theme={theme}
            />

            {/* HEADER */}

            <div className="relative z-10 flex justify-between items-start gap-4">

              <div className="min-w-0">

                <div className="
                  flex
                  items-center
                  gap-1.5
                  text-[9px]
                  font-black
                  uppercase
                  tracking-widest
                  opacity-70
                ">
                  <cat.icon className="w-3.5 h-3.5" />
                  <span>
                    {cardData?.organizer ||
                      cat.defaultBadge}
                  </span>
                </div>

                <h1 className="
                  text-3xl
                  sm:text-4xl
                  font-black
                  uppercase
                  tracking-tight
                  mt-1
                  truncate
                ">
                  {cardData?.title ||
                    activeType.toUpperCase()}
                </h1>

                <p
                  className={`
                    text-[10px]
                    font-mono
                    font-bold
                    tracking-widest
                    uppercase
                    ${theme.accent}
                  `}
                >
                  {cardData?.receiver_name
                    ? `PASS FOR: ${cardData.receiver_name}`
                    : "VIP ACCESS TICKET"}
                </p>

              </div>


              <div className="
                w-12 h-12
                rounded-2xl
                border border-current/10
                flex items-center
                justify-center
                shrink-0
                bg-black/[.03]
              ">
                <cat.icon className="w-6 h-6" />
              </div>

            </div>


            {/* TYPE-SPECIFIC INFO */}

            {activeType === "flight" && (
              <div className="
                relative z-10
                flex items-center
                justify-center
                gap-4
                my-2
              ">
                <span className="font-mono font-black text-xl">
                  {cardData?.origin || "THR"}
                </span>

                <Plane className="
                  w-5 h-5
                  text-emerald-600
                  rotate-90
                " />

                <span className="font-mono font-black text-xl">
                  {cardData?.destination || "DXB"}
                </span>
              </div>
            )}

            {activeType === "cinema" && (
              <div className="
                relative z-10
                flex items-center gap-3
                text-xs font-black
              ">
                <Clapperboard className="w-4 h-4" />
                <span>
                  SCREEN {cardData?.section || "IMAX 01"}
                </span>
              </div>
            )}

            {activeType === "concert" && (
              <div className="
                relative z-10
                flex items-center gap-3
                text-xs font-black
              ">
                <Mic2 className="w-4 h-4" />
                <span>
                  LIVE PERFORMANCE
                </span>
              </div>
            )}

            {activeType === "football" && (
              <div className="
                relative z-10
                flex items-center gap-3
                text-xs font-black
              ">
                <Goal className="w-4 h-4" />
                <span>
                  VIP MATCH ACCESS
                </span>
              </div>
            )}

            {/* INFO GRID */}

            <div
              className={`
                relative z-10
                grid
                ${
                  isVertical
                    ? "grid-cols-2"
                    : "grid-cols-3"
                }
                gap-x-5
                gap-y-3
                border-y
                border-current/10
                py-4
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

            <div className="
              relative z-10
              flex items-center
              justify-between
              gap-4
            ">

              <div className="min-w-0">
                <span
                  className={`
                    text-[8px]
                    font-black
                    tracking-widest
                    uppercase
                    block
                    ${theme.accent}
                  `}
                >
                  LOCATION / VENUE
                </span>

                <span className="
                  text-[10px]
                  font-black
                  font-mono
                  truncate
                  block
                ">
                  {cardData?.location ||
                    "TEHRAN INTERNATIONAL"}
                </span>
              </div>

              <div className="shrink-0">
                <div className="
                  w-28
                  h-5
                  bg-[repeating-linear-gradient(90deg,#000,#000_2px,transparent_2px,transparent_4px)]
                  opacity-70
                " />

                <span className="
                  text-[7px]
                  font-mono
                  tracking-widest
                  block
                  text-right
                ">
                  839201938201
                </span>
              </div>

            </div>

          </div>


          {/* PERFORATION */}

          <div
            className={`
              relative
              bg-slate-300
              ${
                isVertical
                  ? "w-full h-[2px]"
                  : "w-[2px] h-full"
              }
              shrink-0
            `}
          >

            <div
              className={`
                absolute
                ${
                  isVertical
                    ? "left-0 right-0 -top-[10px]"
                    : "top-0 bottom-0 -left-[10px]"
                }
                flex
                justify-between
              `}
            >

              <div className="
                w-5 h-5
                rounded-full
                bg-slate-900
              />

              <div className="
                w-5 h-5
                rounded-full
                bg-slate-900
              />

            </div>

          </div>


          {/* QR STUB */}

          <div
            className={`
              ${theme.stub}
              shrink-0
              ${
                isVertical
                  ? "w-full h-[150px]"
                  : "w-[220px] h-full"
              }
              p-5
              flex
              ${
                isVertical
                  ? "flex-row"
                  : "flex-col"
              }
              justify-between
              items-center
              text-center
            `}
          >

            <div>
              <span className="
                text-[8px]
                font-mono
                tracking-widest
                uppercase
                opacity-70
              ">
                VERIFICATION ID
              </span>

              <span className="
                text-xs
                font-mono
                font-black
                block
              ">
                {ticketId}
              </span>
            </div>


            <div className="
              bg-white
              p-2
              rounded-2xl
              shadow-xl
            ">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                  ticketUrl
                )}`}
                alt="QR"
                className="
                  w-24
                  h-24
                  sm:w-28
                  sm:h-28
                "
              />
            </div>


            <span className="
              text-[8px]
              font-bold
              tracking-widest
              uppercase
              opacity-80
            ">
              ✦ SCAN FOR ENTRY ✦
            </span>

          </div>

        </div>


        {/* ==================================================
            BACK
        ================================================== */}

        <div
          ref={isFlipped ? cardCaptureRef : undefined}
          className={`
            absolute inset-0
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
            rounded-[34px]
            overflow-hidden
            bg-slate-950
            text-white
            border
            border-emerald-500/20
            p-8
            flex
            flex-col
            justify-between
            items-center
          `}
        >

          <div className="
            flex
            items-center
            gap-2
          ">
            <ShieldCheck className="
              w-5 h-5
              text-emerald-400
            " />

            <span className="
              font-mono
              font-bold
              text-xs
              tracking-wider
            ">
              AUTHENTIC DIGITAL CARDLY TICKET
            </span>
          </div>


          <div className="
            text-center
            opacity-40
          ">
            <Ticket className="w-14 h-14 mx-auto" />

            <p className="
              mt-3
              text-[9px]
              font-mono
              tracking-[.3em]
            ">
              CARDLY VERIFIED
            </p>
          </div>


          <div className="
            bg-white
            p-4
            rounded-3xl
            shadow-2xl
          ">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
                ticketUrl
              )}`}
              alt="Back QR"
              className="
                w-36
                h-36
                sm:w-44
                sm:h-44
              "
            />
          </div>


          <span className="
            text-[9px]
            font-mono
            text-slate-400
          ">
            ID: {ticketId}
          </span>

        </div>

      </div>
    </div>
  );
}


// ======================================================
// INFO ITEM
// ======================================================

function InfoItem({
  icon,
  label,
  value,
  theme,
}: any) {
  return (
    <div>
      <div
        className={`
          flex
          items-center
          gap-1
          text-[8px]
          font-black
          tracking-widest
          uppercase
          ${theme.accent}
        `}
      >
        <span className="opacity-80 [&>svg]:w-3 [&>svg]:h-3">
          {icon}
        </span>

        {label}
      </div>

      <div className="
        text-[10px]
        font-black
        font-mono
        mt-0.5
        truncate
      ">
        {value}
      </div>
    </div>
  );
}


// ======================================================
// MAIN
// ======================================================

function CardlyPageContent() {

  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const id =
    (params?.id as string) ||
    "CRD-9021";

  const captureRef =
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


  // ======================================================
  // FETCH
  // ======================================================

  useEffect(() => {

    async function fetchCard() {

      try {

        const res = await fetch(
          `/api/card?id=${encodeURIComponent(id)}`,
          {
            cache: "no-store",
          }
        );

        if (!res.ok) return;

        const json = await res.json();

        const fetchedData =
          Array.isArray(json.data)
            ? json.data[0]
            : json.data || json;

        if (fetchedData) {

          setCardData(fetchedData);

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


  // ======================================================
  // CONFIG
  // ======================================================

  const activeTheme =
    themesConfig.find(
      (theme) =>
        theme.id === activeThemeId
    ) || themesConfig[0];

  const ticketUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://cardly.ir/c/${id}`;


  // ======================================================
  // TYPE CHANGE
  // ======================================================

  const handleTypeChange = (
    typeId: string
  ) => {

    setActiveType(typeId);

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


  // ======================================================
  // THEME CHANGE
  // ======================================================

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


  // ======================================================
  // COPY
  // ======================================================

  const handleCopy = async () => {

    await navigator.clipboard.writeText(
      ticketUrl
    );

    setCopied(true);

    setTimeout(
      () => setCopied(false),
      2000
    );

  };


  // ======================================================
  // DOWNLOAD ONE SIDE
  // ======================================================

  const downloadCurrentSide =
    async () => {

      if (!captureRef.current)
        return;

      try {

        setDownloading(true);

        const dataUrl =
          await toPng(
            captureRef.current,
            {
              pixelRatio: 3,
              cacheBust: true,
              backgroundColor:
                "transparent",
            }
          );

        const a =
          document.createElement("a");

        a.download =
          `Cardly-${id}-${
            isFlipped
              ? "back"
              : "front"
          }.png`;

        a.href = dataUrl;

        a.click();

      } catch (error) {

        console.error(
          "Download error:",
          error
        );

      } finally {

        setDownloading(false);

      }
    };


  // ======================================================
  // DOWNLOAD BOTH
  // ======================================================

  const downloadBothSides =
    async () => {

      if (!captureRef.current)
        return;

      try {

        setDownloading(true);

        /*
         * First download front.
         */

        setIsFlipped(false);

        await new Promise(
          (resolve) =>
            setTimeout(resolve, 350)
        );

        if (captureRef.current) {

          const front =
            await toPng(
              captureRef.current,
              {
                pixelRatio: 3,
                cacheBust: true,
                backgroundColor:
                  "transparent",
              }
            );

          const frontLink =
            document.createElement("a");

          frontLink.download =
            `Cardly-${id}-front.png`;

          frontLink.href = front;

          frontLink.click();

        }


        /*
         * Then download back.
         */

        setIsFlipped(true);

        await new Promise(
          (resolve) =>
            setTimeout(resolve, 500)
        );

        if (captureRef.current) {

          const back =
            await toPng(
              captureRef.current,
              {
                pixelRatio: 3,
                cacheBust: true,
                backgroundColor:
                  "transparent",
              }
            );

          const backLink =
            document.createElement("a");

          backLink.download =
            `Cardly-${id}-back.png`;

          backLink.href = back;

          backLink.click();

        }

      } catch (error) {

        console.error(
          "Download both sides error:",
          error
        );

      } finally {

        setIsFlipped(false);
        setDownloading(false);

      }

    };


  // ======================================================
  // LAYOUT
  // ======================================================

  const changeLayout =
    (mode: LayoutMode) => {

      setLayout(mode);

      /*
       * Reset rotation when changing
       * orientation.
       */

      setIsFlipped(false);

    };


  // ======================================================
  // RENDER
  // ======================================================

  return (
    <div className="
      min-h-screen
      bg-white
      text-slate-950
      flex
      flex-col
    ">


      {/* ==================================================
          HEADER
      ================================================== */}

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
          px-4
          sm:px-6
          py-3
        ">

          <div className="
            flex
            items-center
            justify-between
            gap-3
          ">

            {/* BRAND */}

            <div className="
              flex
              items-center
              gap-2.5
            ">

              <div className="
                w-9
                h-9
                bg-emerald-500
                rounded-2xl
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
                text-xl
                tracking-wider
              ">
                CARDLY
              </span>

            </div>


            {/* ACTIONS */}

            <div className="
              flex
              items-center
              gap-2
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
                  hover:border-emerald-200
                  px-3
                  py-2
                  rounded-xl
                  text-xs
                  font-bold
                  transition
                "
              >

                {copied ? (
                  <Check className="
                    w-3.5
                    h-3.5
                    text-emerald-600
                  " />
                ) : (
                  <Share2 className="
                    w-3.5
                    h-3.5
                  " />
                )}

                <span className="
                  hidden
                  sm:block
                ">
                  {copied
                    ? "کپی شد"
                    : "اشتراک‌گذاری"}
                </span>

              </button>


              <button
                onClick={downloadBothSides}
                disabled={downloading}
                className="
                  flex
                  items-center
                  gap-1.5
                  bg-emerald-500
                  hover:bg-emerald-400
                  text-black
                  px-3.5
                  py-2
                  rounded-xl
                  text-xs
                  font-black
                  transition
                  shadow-lg
                  disabled:opacity-50
                "
              >

                <Download className="
                  w-3.5
                  h-3.5
                " />

                <span className="
                  hidden
                  sm:block
                ">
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
                activeType === cat.id;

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
                  <Icon className="
                    w-3.5
                    h-3.5
                  " />

                  {cat.label}
                </button>
              );

            })}

          </div>

        </div>

      </header>


      {/* ==================================================
          MAIN
      ================================================== */}

      <main className="
        flex-1
        w-full
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        py-5
      ">


        {/* TOOLBAR */}

        <div className="
          flex
          flex-wrap
          items-center
          justify-between
          gap-3
          mb-6
        ">


          {/* THEME DROPDOWN */}

          <div className="
            relative
          ">

            <button
              onClick={() =>
                setThemeOpen(
                  !themeOpen
                )
              }
              className="
                flex
                items-center
                gap-2
                bg-white
                border
                border-slate-200
                hover:border-emerald-300
                px-3.5
                py-2
                rounded-xl
                text-xs
                font-bold
                shadow-sm
                transition
              "
            >

              <Sparkles className="
                w-4
                h-4
                text-emerald-500
              " />

              <span>
                استایل کارت:
              </span>

              <span className="
                text-emerald-600
              ">
                {activeTheme.label}
              </span>

              <ChevronDown className="
                w-4
                h-4
                text-slate-400
              " />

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
                    setThemeOpen(false)
                  }
                />

                <div className="
                  absolute
                  top-full
                  left-0
                  mt-2
                  w-72
                  max-h-80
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
                            key={theme.id}
                            onClick={() =>
                              handleThemeChange(
                                theme.id
                              )
                            }
                            className={`
                              text-left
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

                              <span className="
                                w-4
                                h-4
                                rounded-full
                                bg-gradient-to-br
                                from-emerald-400
                                to-slate-900
                              " />

                              {theme.label}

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
            bg-slate-50
            border
            border-slate-200
            p-1
            rounded-2xl
          ">

            {/* HORIZONTAL */}

            <button
              onClick={() =>
                changeLayout(
                  "horizontal"
                )
              }
              className={`
                flex
                items-center
                gap-1.5
                px-3
                py-2
                rounded-xl
                text-xs
                font-bold
                transition
                ${
                  layout ===
                  "horizontal"
                    ? "bg-emerald-500 text-black shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }
              `}
              title="افقی"
            >

              <MoveHorizontal className="
                w-4
                h-4
              " />

              <span className="
                hidden
                sm:inline
              ">
                افقی
              </span>

            </button>


            {/* VERTICAL */}

            <button
              onClick={() =>
                changeLayout(
                  "vertical"
                )
              }
              className={`
                flex
                items-center
                gap-1.5
                px-3
                py-2
                rounded-xl
                text-xs
                font-bold
                transition
                ${
                  layout ===
                  "vertical"
                    ? "bg-emerald-500 text-black shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }
              `}
              title="عمودی"
            >

              <MoveVertical className="
                w-4
                h-4
              " />

              <span className="
                hidden
                sm:inline
              ">
                عمودی
              </span>

            </button>

          </div>


          {/* ROTATE */}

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
              px-4
              py-2
              rounded-xl
              text-xs
              font-bold
              transition
              shadow-sm
            "
          >

            <RotateCw className="
              w-4
              h-4
              text-emerald-600
            " />

            <span>
              {isFlipped
                ? "نمایش روی کارت"
                : "چرخاندن کارت"}
            </span>

          </button>

        </div>


        {/* ==================================================
            CARD
        ================================================== */}

        <div className="
          flex
          justify-center
          items-center
          w-full
          overflow-visible
          py-6
          sm:py-10
        ">

          <Dynamic3DTicket
            cardData={cardData}
            activeType={activeType}
            theme={activeTheme}
            ticketId={id}
            ticketUrl={ticketUrl}
            isFlipped={isFlipped}
            layout={layout}
            cardCaptureRef={captureRef}
          />

        </div>


        {/* ==================================================
            QR PANEL
        ================================================== */}

        <div className="
          max-w-md
          mx-auto
          mt-6
          bg-white
          border
          border-slate-200
          rounded-3xl
          p-5
          shadow-xl
        ">

          <div className="
            flex
            items-center
            justify-between
            mb-2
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


            {/* QR DOWNLOAD */}

            <button
              onClick={async () => {

                try {

                  const qrUrl =
                    `https://api.qrserver.com/v1/create-qr-code/?size=800x800&data=${encodeURIComponent(
                      ticketUrl
                    )}`;

                  const a =
                    document.createElement(
                      "a"
                    );

                  a.href = qrUrl;

                  a.target = "_blank";

                  a.rel =
                    "noopener noreferrer";

                  a.click();

                } catch (error) {

                  console.error(
                    error
                  );

                }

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
                transition
              "
            >

              <Download className="
                w-3.5
                h-3.5
              " />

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
                src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
                  ticketUrl
                )}`}
                alt="QR"
                className="
                  w-44
                  h-44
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
              text-[10px]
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
                <Check className="
                  w-4
                  h-4
                " />
              ) : (
                <Copy className="
                  w-4
                  h-4
                " />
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


// ======================================================
// PAGE
// ======================================================

export default function DynamicCardlyPage() {

  return (
    <Suspense
      fallback={
        <div className="
          min-h-screen
          bg-white
          flex
          items-center
          justify-center
          text-emerald-600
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

