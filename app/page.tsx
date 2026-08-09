
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  BarChart3,
  Check,
  ChevronDown,
  Crown,
  Globe,
  Heart,
  Link2,
  Menu,
  QrCode,
  ScanLine,
  Send,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Users,
  X,
  Zap,
} from "lucide-react";

import {
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";

import {
  useRef,
  useState,
} from "react";

/* =========================================================
   REVEAL
========================================================= */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);

  const visible = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 45,
      }}
      animate={
        visible
          ? {
              opacity: 1,
              y: 0,
            }
          : {}
      }
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   FLOATING SHAPE
========================================================= */

function FloatingShape({
  className,
  delay = 0,
}: {
  className: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full ${className}`}
      animate={{
        y: [0, -20, 0],
        x: [0, 10, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 7,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* =========================================================
   PHONE MOCKUP
========================================================= */

function PhoneMockup() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
        rotate: 4,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: 0,
      }}
      transition={{
        duration: 1,
        delay: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mx-auto w-[285px] sm:w-[320px]"
    >
      {/* glow */}

      <div
        className="
          absolute
          inset-8
          rounded-[4rem]
          bg-[#66BB6A]/20
          blur-[70px]
        "
      />

      {/* phone */}

      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          relative
          rounded-[3rem]
          border-[8px]
          border-[#17351C]
          bg-[#17351C]
          p-2
          shadow-[0_45px_100px_rgba(22,61,28,.22)]
        "
      >
        <div
          className="
            absolute
            left-1/2
            top-2
            z-20
            h-6
            w-24
            -translate-x-1/2
            rounded-full
            bg-[#17351C]
          "
        />

        <div
          className="
            overflow-hidden
            rounded-[2.35rem]
            bg-[#F7FBF7]
          "
        >
          {/* profile */}

          <div
            className="
              relative
              overflow-hidden
              bg-gradient-to-br
              from-[#2E7D32]
              via-[#43A047]
              to-[#81C784]
              px-6
              pb-8
              pt-12
              text-white
            "
          >
            <div
              className="
                absolute
                -right-12
                -top-12
                h-32
                w-32
                rounded-full
                bg-white/10
              "
            />

            <div className="relative flex items-center gap-4">
              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-white/15
                  text-lg
                  font-black
                  backdrop-blur
                "
              >
                A
              </div>

              <div>
                <p className="text-sm font-black">
                  Ahmadreza Nouri
                </p>

                <p className="mt-1 text-[10px] text-white/70">
                  Software Engineer
                </p>
              </div>
            </div>

            <p className="mt-6 text-[10px] leading-5 text-white/70">
              Digital business card created with Cardly.
            </p>
          </div>

          {/* content */}

          <div className="space-y-3 p-5">
            <div
              className="
                rounded-2xl
                border
                border-gray-100
                bg-white
                p-4
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#E8F5E9]
                    text-[#2E7D32]
                  "
                >
                  <Link2 size={16} />
                </div>

                <div>
                  <p className="text-[10px] text-gray-400">
                    Website
                  </p>

                  <p className="mt-1 text-xs font-bold">
                    cardly.app/ahmad
                  </p>
                </div>
              </div>
            </div>

            <div
              className="
                flex
                items-center
                justify-between
                rounded-2xl
                bg-[#17351C]
                px-4
                py-3.5
                text-white
              "
            >
              <span className="text-[10px] font-bold">
                Share card
              </span>

              <Send size={15} />
            </div>

            <div className="flex gap-2">
              {[Globe, Users, Heart].map(
                (Icon, index) => (
                  <div
                    key={index}
                    className="
                      flex
                      h-9
                      flex-1
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-gray-100
                      bg-white
                      text-gray-400
                    "
                  >
                    <Icon size={15} />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* floating qr */}

      <motion.div
        animate={{
          y: [0, -8, 0],
          rotate: [0, 2, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="
          absolute
          -left-10
          bottom-20
          hidden
          rounded-2xl
          border
          border-gray-100
          bg-white
          p-4
          shadow-[0_20px_50px_rgba(0,0,0,.1)]
          sm:block
        "
      >
        <QrCode
          size={55}
          className="text-[#17351C]"
        />

        <p className="mt-2 text-center text-[8px] font-bold text-gray-400">
          SCAN ME
        </p>
      </motion.div>

      {/* floating badge */}

      <motion.div
        animate={{
          y: [0, 7, 0],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
        }}
        className="
          absolute
          -right-8
          top-32
          hidden
          items-center
          gap-2
          rounded-full
          border
          border-[#DDEFE0]
          bg-white
          px-4
          py-2.5
          text-[9px]
          font-black
          text-[#2E7D32]
          shadow-[0_15px_40px_rgba(0,0,0,.08)]
          sm:flex
        "
      >
        <BadgeCheck size={14} />

        Verified Card
      </motion.div>
    </motion.div>
  );
}

/* =========================================================
   FEATURE CARD
========================================================= */

const features = [
  {
    icon: Smartphone,
    title: "طراحی کاملاً دیجیتال",
    text: "کارتت روی موبایل، تبلت و دسکتاپ همیشه زیبا و سریع نمایش داده میشه.",
  },
  {
    icon: QrCode,
    title: "QR Code اختصاصی",
    text: "برای هر کارت یک QR Code اختصاصی بساز و در دنیای واقعی به اشتراک بگذار.",
  },
  {
    icon: Link2,
    title: "لینک اختصاصی",
    text: "هر کارت یک آدرس اختصاصی دارد که می‌توانی در هر جایی ارسالش کنی.",
  },
  {
    icon: Sparkles,
    title: "شخصی‌سازی حرفه‌ای",
    text: "رنگ، متن، تصویر، اطلاعات و ظاهر کارت را مطابق سلیقه خودت تغییر بده.",
  },
  {
    icon: BarChart3,
    title: "آمار و گزارش",
    text: "ببین کارتت چند بار دیده شده و مخاطبانت چطور با آن تعامل کرده‌اند.",
  },
  {
    icon: ShieldCheck,
    title: "امن و قابل اعتماد",
    text: "اطلاعات کارت‌ها تحت مدیریت حساب کاربری تو نگهداری می‌شوند.",
  },
];

/* =========================================================
   LANDING
========================================================= */

export default function LandingPage() {
  const [mobileMenu, setMobileMenu] =
    useState(false);

  const { scrollYProgress } =
    useScroll();

  const progress = useSpring(
    scrollYProgress,
    {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001,
    }
  );

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        overflow-hidden
        bg-white
        text-[#102516]
      "
    >
      {/* =====================================================
          PROGRESS
      ===================================================== */}

      <motion.div
        style={{ scaleX: progress }}
        className="
          fixed
          right-0
          top-0
          z-[100]
          h-[3px]
          w-full
          origin-right
          bg-gradient-to-l
          from-[#1B5E20]
          via-[#43A047]
          to-[#A5D6A7]
        "
      />

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header
        className="
          sticky
          top-0
          z-50
          border-b
          border-gray-100/80
          bg-white/85
          backdrop-blur-2xl
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[76px]
            max-w-7xl
            items-center
            justify-between
            px-5
            sm:px-8
          "
        >
          {/* logo */}

          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <motion.div
              whileHover={{
                rotate: 8,
                scale: 1.08,
              }}
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-[13px]
                bg-[#17351C]
                text-lg
                font-black
                text-white
                shadow-[0_10px_30px_rgba(23,53,28,.18)]
              "
            >
              C
            </motion.div>

            <div>
              <p className="text-base font-black tracking-[.18em]">
                CARDLY
              </p>

              <p className="text-[8px] font-medium text-gray-400">
                DIGITAL CARDS
              </p>
            </div>
          </Link>

          {/* desktop nav */}

          <nav className="hidden items-center gap-9 md:flex">
            {[
              ["ویژگی‌ها", "#features"],
              ["کاربردها", "#use-cases"],
              ["چطور کار می‌کند؟", "#how"],
              ["قیمت", "#pricing"],
            ].map(([title, href]) => (
              <a
                key={href}
                href={href}
                className="
                  text-xs
                  font-bold
                  text-gray-400
                  transition
                  hover:text-[#2E7D32]
                "
              >
                {title}
              </a>
            ))}
          </nav>

          {/* actions */}

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              href="/login"
              className="
                px-4
                py-2.5
                text-xs
                font-bold
                text-gray-500
                transition
                hover:text-[#2E7D32]
              "
            >
              ورود
            </Link>

            <Link
              href="/dashboard"
              className="
                group
                flex
                items-center
                gap-2
                rounded-xl
                bg-[#17351C]
                px-5
                py-3
                text-xs
                font-black
                text-white
                transition
                hover:-translate-y-0.5
                hover:bg-[#2E7D32]
              "
            >
              شروع رایگان

              <ArrowLeft
                size={14}
                className="transition group-hover:-translate-x-1"
              />
            </Link>
          </div>

          {/* mobile */}

          <button
            onClick={() =>
              setMobileMenu(!mobileMenu)
            }
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-[#F1F8F2]
              text-[#2E7D32]
              sm:hidden
            "
          >
            {mobileMenu ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>
        </div>

        {/* mobile menu */}

        {mobileMenu && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            className="
              border-t
              border-gray-100
              bg-white
              px-5
              py-5
              sm:hidden
            "
          >
            <div className="space-y-2">
              {[
                ["ویژگی‌ها", "#features"],
                ["کاربردها", "#use-cases"],
                ["چطور کار می‌کند؟", "#how"],
                ["قیمت", "#pricing"],
              ].map(([title, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() =>
                    setMobileMenu(false)
                  }
                  className="
                    block
                    rounded-xl
                    px-4
                    py-3
                    text-sm
                    font-bold
                    text-gray-500
                    hover:bg-[#F7FBF7]
                    hover:text-[#2E7D32]
                  "
                >
                  {title}
                </a>
              ))}

              <Link
                href="/dashboard"
                className="
                  mt-3
                  flex
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#17351C]
                  px-5
                  py-3.5
                  text-sm
                  font-black
                  text-white
                "
              >
                شروع رایگان
              </Link>
            </div>
          </motion.div>
        )}
      </header>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        className="
          relative
          px-5
          pb-28
          pt-20
          sm:px-8
          sm:pb-36
          sm:pt-28
        "
      >
        {/* background shapes */}

        <FloatingShape
          delay={0}
          className="
            right-[5%]
            top-20
            h-32
            w-32
            bg-[#E8F5E9]
            blur-2xl
          "
        />

        <FloatingShape
          delay={2}
          className="
            bottom-10
            left-[4%]
            h-40
            w-40
            bg-[#F1F8F2]
            blur-2xl
          "
        />

        <div
          className="
            relative
            mx-auto
            grid
            max-w-7xl
            items-center
            gap-16
            lg:grid-cols-[1fr_430px]
            lg:gap-24
          "
        >
          {/* text */}

          <div className="text-center lg:text-right">
            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
              }}
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-[#D9EEDB]
                bg-[#F7FBF7]
                px-4
                py-2
                text-[10px]
                font-black
                text-[#2E7D32]
              "
            >
              <span
                className="
                  h-1.5
                  w-1.5
                  animate-pulse
                  rounded-full
                  bg-[#43A047]
                "
              />

              کارت دیجیتال، ساده‌تر از همیشه
            </motion.div>

            <motion.h1
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.9,
                delay: 0.1,
              }}
              className="
                mt-7
                text-4xl
                font-black
                leading-[1.3]
                tracking-tight
                sm:text-6xl
                lg:text-[68px]
              "
            >
              کارتت را
              <br />

              <span
                className="
                  bg-gradient-to-l
                  from-[#1B5E20]
                  via-[#43A047]
                  to-[#81C784]
                  bg-clip-text
                  text-transparent
                "
              >
                دیجیتال کن.
              </span>
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.25,
              }}
              className="
                mx-auto
                mt-7
                max-w-xl
                text-sm
                leading-8
                text-gray-500
                lg:mx-0
                lg:text-base
              "
            >
              با Cardly کارت ویزیت،
              کارت عضویت، دعوت‌نامه و
              کارت‌های دیجیتال حرفه‌ای
              بساز، شخصی‌سازی کن و فقط
              با یک لینک به اشتراک بگذار.
            </motion.p>

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.4,
              }}
              className="
                mt-9
                flex
                flex-col
                items-center
                gap-3
                sm:flex-row
                lg:justify-start
              "
            >
              <Link
                href="/dashboard"
                className="
                  group
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-[#17351C]
                  px-7
                  py-4
                  text-sm
                  font-black
                  text-white
                  shadow-[0_20px_45px_rgba(23,53,28,.18)]
                  transition
                  hover:-translate-y-1
                  hover:bg-[#2E7D32]
                  sm:w-auto
                "
              >
                ساخت کارت رایگان

                <ArrowLeft
                  size={17}
                  className="transition group-hover:-translate-x-1"
                />
              </Link>

              <a
                href="#how"
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  border
                  border-gray-200
                  bg-white
                  px-7
                  py-4
                  text-sm
                  font-bold
                  text-gray-600
                  transition
                  hover:border-[#A5D6A7]
                  hover:text-[#2E7D32]
                  sm:w-auto
                "
              >
                چطور کار می‌کند؟

                <ChevronDown size={16} />
              </a>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.8,
              }}
              className="
                mt-8
                flex
                flex-wrap
                items-center
                justify-center
                gap-x-6
                gap-y-3
                text-[10px]
                text-gray-400
                lg:justify-start
              "
            >
              {[
                "بدون کارت بانکی",
                "یک ماه رایگان",
                "لغو در هر زمان",
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2"
                >
                  <Check
                    size={13}
                    className="text-[#43A047]"
                  />

                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* phone */}

          <div className="relative order-first lg:order-last">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* =====================================================
          TRUST BAR
      ===================================================== */}

      <section className="border-y border-gray-100">
        <div
          className="
            mx-auto
            flex
            max-w-5xl
            flex-wrap
            items-center
            justify-center
            gap-x-10
            gap-y-4
            px-5
            py-7
            text-[10px]
            font-bold
            text-gray-400
            sm:gap-x-16
          "
        >
          <span className="flex items-center gap-2">
            <ShieldCheck
              size={15}
              className="text-[#43A047]"
            />
            امن و خصوصی
          </span>

          <span className="flex items-center gap-2">
            <Zap
              size={15}
              className="text-[#43A047]"
            />
            سریع و سبک
          </span>

          <span className="flex items-center gap-2">
            <Smartphone
              size={15}
              className="text-[#43A047]"
            />
            کاملاً ریسپانسیو
          </span>

          <span className="flex items-center gap-2">
            <Globe
              size={15}
              className="text-[#43A047]"
            />
            قابل دسترسی از همه‌جا
          </span>
        </div>
      </section>

      {/* =====================================================
          INTRO
      ===================================================== */}

      <section
        id="use-cases"
        className="px-5 py-28 sm:px-8 sm:py-36"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[10px] font-black tracking-[.25em] text-[#2E7D32]">
                MADE FOR YOU
              </p>

              <h2
                className="
                  mt-4
                  text-3xl
                  font-black
                  leading-tight
                  sm:text-5xl
                "
              >
                هر کارت،
                <br />

                <span className="text-[#2E7D32]">
                  یک تجربه متفاوت.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-gray-500">
                Cardly فقط یک صفحه ساده نیست.
                هر کارت می‌تواند یک هویت،
                یک دعوت، یک عضویت یا یک
                نقطه شروع برای ارتباط باشد.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Users,
                title: "کارت ویزیت",
                text: "اطلاعات تماس، شبکه‌های اجتماعی و برند شخصی.",
              },
              {
                icon: Crown,
                title: "کارت VIP",
                text: "برای باشگاه‌ها، برندها و مشتریان ویژه.",
              },
              {
                icon: ScanLine,
                title: "دعوت‌نامه",
                text: "برای جشن، ایونت، کنسرت و مراسم.",
              },
              {
                icon: Heart,
                title: "کارت شخصی",
                text: "برای هر چیزی که می‌خواهی متفاوت باشد.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.08}
                >
                  <motion.div
                    whileHover={{
                      y: -8,
                    }}
                    className="
                      group
                      h-full
                      rounded-[1.75rem]
                      border
                      border-gray-100
                      bg-white
                      p-7
                      shadow-[0_15px_45px_rgba(0,0,0,.035)]
                      transition
                      hover:border-[#CFE6D1]
                      hover:shadow-[0_25px_60px_rgba(46,125,50,.08)]
                    "
                  >
                    <div
                      className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-2xl
                        bg-[#F1F8F2]
                        text-[#2E7D32]
                        transition
                        group-hover:bg-[#2E7D32]
                        group-hover:text-white
                      "
                    >
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-7 font-black">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-7 text-gray-500">
                      {item.text}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-[#2E7D32]">
                      مشاهده نمونه

                      <ArrowUpLeft
                        size={13}
                      />
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          HOW
      ===================================================== */}

      <section
        id="how"
        className="bg-[#F7FBF7] px-5 py-28 sm:px-8 sm:py-36"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <p className="text-[10px] font-black tracking-[.25em] text-[#2E7D32]">
                HOW IT WORKS
              </p>

              <h2 className="mt-4 text-3xl font-black sm:text-5xl">
                از ایده تا کارت،
                <br />

                <span className="text-[#2E7D32]">
                  فقط چند قدم.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="relative mt-20 grid gap-10 md:grid-cols-3">
            <div
              className="
                absolute
                right-[16%]
                left-[16%]
                top-8
                hidden
                h-px
                bg-gradient-to-l
                from-transparent
                via-[#B9DDBD]
                to-transparent
                md:block
              "
            />

            {[
              {
                number: "01",
                icon: Sparkles,
                title: "یک قالب انتخاب کن",
                text: "از بین قالب‌های حرفه‌ای Cardly، ظاهر مناسب کارتت را انتخاب کن.",
              },
              {
                number: "02",
                icon: Smartphone,
                title: "شخصی‌سازی کن",
                text: "اطلاعات، تصویر، رنگ و محتوای کارت را مطابق سلیقه خودت تغییر بده.",
              },
              {
                number: "03",
                icon: Send,
                title: "به اشتراک بگذار",
                text: "لینک یا QR Code کارتت را برای دیگران ارسال کن.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.number}
                  delay={index * 0.12}
                >
                  <div className="relative text-center">
                    <motion.div
                      whileHover={{
                        scale: 1.1,
                        rotate: 5,
                      }}
                      className="
                        relative
                        z-10
                        mx-auto
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-2xl
                        border
                        border-[#CFE6D1]
                        bg-white
                        text-[#2E7D32]
                        shadow-[0_15px_35px_rgba(46,125,50,.08)]
                      "
                    >
                      <Icon size={25} />
                    </motion.div>

                    <p className="mt-6 text-[10px] font-black tracking-[.25em] text-[#2E7D32]/60">
                      {item.number}
                    </p>

                    <h3 className="mt-2 text-base font-black">
                      {item.title}
                    </h3>

                    <p className="mx-auto mt-3 max-w-xs text-xs leading-7 text-gray-500">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section
        id="features"
        className="px-5 py-28 sm:px-8 sm:py-36"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-black tracking-[.25em] text-[#2E7D32]">
                  POWERFUL FEATURES
                </p>

                <h2 className="mt-4 text-3xl font-black sm:text-5xl">
                  همه چیز برای یک
                  <br />

                  <span className="text-[#2E7D32]">
                    کارت حرفه‌ای.
                  </span>
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-gray-500">
                ابزارهایی که لازم داری تا
                یک کارت ساده را به یک تجربه
                دیجیتال واقعی تبدیل کنی.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={(index % 3) * 0.08}
                >
                  <motion.div
                    whileHover={{
                      y: -7,
                    }}
                    className="
                      group
                      rounded-[1.75rem]
                      border
                      border-gray-100
                      bg-white
                      p-7
                      transition
                      hover:border-[#D2E8D4]
                      hover:shadow-[0_25px_60px_rgba(46,125,50,.07)]
                    "
                  >
                    <div
                      className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-2xl
                        bg-[#F1F8F2]
                        text-[#2E7D32]
                      "
                    >
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-7 font-black">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-7 text-gray-500">
                      {item.text}
                    </p>

                    <div className="mt-7 h-px w-0 bg-[#43A047] transition-all duration-500 group-hover:w-full" />
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          QR SHOWCASE
      ===================================================== */}

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div
            className="
              relative
              mx-auto
              max-w-7xl
              overflow-hidden
              rounded-[2.5rem]
              bg-[#17351C]
              px-7
              py-14
              text-white
              sm:px-14
              sm:py-20
            "
          >
            <FloatingShape
              className="
                -right-20
                -top-24
                h-72
                w-72
                bg-[#66BB6A]/15
                blur-3xl
              "
            />

            <FloatingShape
              delay={2}
              className="
                -bottom-24
                -left-20
                h-72
                w-72
                bg-[#A5D6A7]/10
                blur-3xl
              "
            />

            <div className="relative grid items-center gap-14 lg:grid-cols-2">
              <div>
                <div
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    bg-white/10
                    px-4
                    py-2
                    text-[10px]
                    font-bold
                    text-[#A5D6A7]
                  "
                >
                  <QrCode size={14} />

                  ONE SCAN AWAY
                </div>

                <h2 className="mt-6 text-3xl font-black leading-tight sm:text-5xl">
                  کارتت را در
                  <br />

                  <span className="text-[#81C784]">
                    دنیای واقعی هم ببر.
                  </span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-8 text-white/55">
                  QR Code اختصاصی کارتت را
                  روی کارت چاپی، بسته‌بندی،
                  میز، پوستر یا هر جای دیگری
                  قرار بده و مخاطب را مستقیم
                  به کارت دیجیتال هدایت کن.
                </p>

                <Link
                  href="/dashboard"
                  className="
                    mt-8
                    inline-flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-white
                    px-6
                    py-4
                    text-sm
                    font-black
                    text-[#17351C]
                    transition
                    hover:-translate-y-1
                  "
                >
                  ساخت کارت

                  <ArrowLeft size={17} />
                </Link>
              </div>

              <div className="flex justify-center">
                <motion.div
                  animate={{
                    rotate: [0, 2, -2, 0],
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                  }}
                  className="
                    rounded-[2rem]
                    bg-white
                    p-7
                    text-[#17351C]
                    shadow-[0_35px_80px_rgba(0,0,0,.25)]
                  "
                >
                  <QrCode
                    size={180}
                    strokeWidth={1.4}
                  />

                  <div className="mt-5 text-center">
                    <p className="text-xs font-black">
                      CARDLY
                    </p>

                    <p className="mt-1 text-[9px] text-gray-400">
                      SCAN TO OPEN
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* =====================================================
          PRICING
      ===================================================== */}

      <section
        id="pricing"
        className="bg-[#F7FBF7] px-5 py-28 sm:px-8 sm:py-36"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <p className="text-[10px] font-black tracking-[.25em] text-[#2E7D32]">
                SIMPLE PRICING
              </p>

              <h2 className="mt-4 text-3xl font-black sm:text-5xl">
                اول امتحان کن،
                <br />

                <span className="text-[#2E7D32]">
                  بعد تصمیم بگیر.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-500">
                یک ماه کامل به تمام امکانات
                دسترسی داشته باش و بعد پلن
                مناسب خودت را انتخاب کن.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div
              className="
                mx-auto
                mt-16
                max-w-md
                rounded-[2.5rem]
                border
                border-[#CFE6D1]
                bg-white
                p-8
                shadow-[0_25px_70px_rgba(46,125,50,.08)]
                sm:p-10
              "
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black tracking-[.2em] text-[#2E7D32]">
                    CARDLY PRO
                  </p>

                  <h3 className="mt-2 text-xl font-black">
                    شروع رایگان
                  </h3>
                </div>

                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#E8F5E9]
                    text-[#2E7D32]
                  "
                >
                  <Crown size={23} />
                </div>
              </div>

              <div className="mt-9 flex items-end gap-2">
                <span className="text-5xl font-black">
                  ۱ ماه
                </span>

                <span className="mb-2 text-sm font-bold text-gray-400">
                  رایگان
                </span>
              </div>

              <p className="mt-4 text-xs leading-7 text-gray-400">
                بدون پرداخت هزینه شروع کن و
                تمام امکانات اصلی Cardly را
                تجربه کن.
              </p>

              <div className="my-8 h-px bg-gray-100" />

              <div className="space-y-4">
                {[
                  "ساخت کارت دیجیتال",
                  "QR Code اختصاصی",
                  "لینک اختصاصی",
                  "قالب‌های حرفه‌ای",
                  "شخصی‌سازی کارت",
                  "آمار بازدید",
                ].map((item) => (
                  <div
                    key={item}
                    className="
                      flex
                      items-center
                      gap-3
                      text-xs
                      font-bold
                      text-gray-600
                    "
                  >
                    <span
                      className="
                        flex
                        h-5
                        w-5
                        items-center
                        justify-center
                        rounded-full
                        bg-[#E8F5E9]
                        text-[#2E7D32]
                      "
                    >
                      <Check size={12} />
                    </span>

                    {item}
                  </div>
                ))}
              </div>

              <Link
                href="/plan"
                className="
                  mt-9
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-[#17351C]
                  px-6
                  py-4
                  text-sm
                  font-black
                  text-white
                  transition
                  hover:-translate-y-1
                  hover:bg-[#2E7D32]
                "
              >
                شروع یک ماه رایگان

                <ArrowLeft size={17} />
              </Link>

              <p className="mt-4 text-center text-[9px] text-gray-400">
                بدون نیاز به کارت بانکی
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="px-5 py-32 sm:px-8 sm:py-40">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              animate={{
                rotate: [0, 8, -8, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="
                mx-auto
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-[#E8F5E9]
                text-[#2E7D32]
              "
            >
              <Sparkles size={28} />
            </motion.div>

            <h2 className="mt-7 text-3xl font-black leading-tight sm:text-5xl">
              کارت بعدیت را
              <br />

              <span className="text-[#2E7D32]">
                همین امروز بساز.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-gray-500">
              ساده شروع کن، حرفه‌ای دیده شو.
              Cardly آماده است تا کارت دیجیتال
              بعدی تو را بسازد.
            </p>

            <Link
              href="/dashboard"
              className="
                group
                mt-9
                inline-flex
                items-center
                gap-3
                rounded-2xl
                bg-[#17351C]
                px-8
                py-4
                text-sm
                font-black
                text-white
                shadow-[0_20px_45px_rgba(23,53,28,.18)]
                transition
                hover:-translate-y-1
                hover:bg-[#2E7D32]
              "
            >
              ساخت اولین کارت

              <ArrowLeft
                size={18}
                className="transition group-hover:-translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer
        className="
          border-t
          border-gray-100
          px-5
          py-9
          sm:px-8
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            items-center
            justify-between
            gap-5
            sm:flex-row
          "
        >
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                bg-[#17351C]
                text-sm
                font-black
                text-white
              "
            >
              C
            </div>

            <span className="text-sm font-black tracking-[.18em]">
              CARDLY
            </span>
          </Link>

          <p className="text-[10px] text-gray-400">
            © 2026 Cardly — تمامی حقوق محفوظ است.
          </p>

          <div className="flex items-center gap-2 text-[10px] text-gray-400">
            ساخته شده با

            <Heart
              size={12}
              className="fill-[#2E7D32] text-[#2E7D32]"
            />

            برای نسل دیجیتال
          </div>
        </div>
      </footer>
    </main>
  );
}

