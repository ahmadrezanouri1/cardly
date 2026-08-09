
"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "next/navigation";

type Card = {
  id: string;
  user_id: string;
  type: "invitation" | "postcard";

  title: string;
  description: string | null;

  sender_name: string | null;
  receiver_name: string | null;

  message: string | null;

  image: string | null;
  background: string | null;

  event_date: string | null;
  event_time: string | null;

  location: string | null;
  phone: string | null;

  slug: string | null;
  qr_code: string | null;

  created_at: string;
  updated_at: string;
};

export default function PublicCardPage() {
  const params = useParams();

  const id = params.id as string;

  const [card, setCard] =
    useState<Card | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [copied, setCopied] =
    useState(false);

  // =====================================================
  // GET CARD
  // =====================================================

  useEffect(() => {
    if (!id) return;

    const getCard = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `/api/card?id=${id}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result =
          await response.json();

        if (!response.ok) {
          throw new Error(
            result.error ||
              "کارت پیدا نشد."
          );
        }

        const cardData =
          Array.isArray(result.data)
            ? result.data[0]
            : result.data;

        if (!cardData) {
          throw new Error(
            "این کارت وجود ندارد."
          );
        }

        setCard(cardData);
      } catch (error) {
        console.error(error);

        setError(
          error instanceof Error
            ? error.message
            : "خطایی رخ داد."
        );
      } finally {
        setLoading(false);
      }
    };

    getCard();
  }, [id]);

  // =====================================================
  // COPY LINK
  // =====================================================

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Ignore clipboard error.
    }
  };

  // =====================================================
  // SHARE
  // =====================================================

  const shareCard = async () => {
    if (!card) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title:
            card.title ||
            "Cardly",

          text:
            card.description ||
            "یک کارت برای شما ارسال شده است.",

          url: window.location.href,
        });
      } else {
        await copyLink();
      }
    } catch {
      // User cancelled share.
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <main
        dir="rtl"
        className="
          flex
          min-h-screen
          items-center
          justify-center
          bg-[#f7faf8]
          px-4
        "
      >
        <div className="text-center">

          <div
            className="
              mx-auto
              h-12
              w-12
              animate-spin
              rounded-full
              border-4
              border-green-100
              border-t-green-600
            "
          />

          <p
            className="
              mt-5
              text-sm
              text-gray-500
            "
          >
            در حال بارگذاری کارت...
          </p>

        </div>
      </main>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (!card) {
    return (
      <main
        dir="rtl"
        className="
          flex
          min-h-screen
          items-center
          justify-center
          bg-[#f7faf8]
          px-4
        "
      >
        <div
          className="
            w-full
            max-w-md
            rounded-[2rem]
            border
            border-gray-100
            bg-white
            p-8
            text-center
            shadow-xl
          "
        >

          <div className="text-6xl">
            💔
          </div>

          <h1
            className="
              mt-5
              text-2xl
              font-bold
              text-gray-900
            "
          >
            کارت پیدا نشد
          </h1>

          <p
            className="
              mt-3
              text-sm
              leading-7
              text-gray-500
            "
          >
            {error ||
              "این کارت وجود ندارد یا دیگر در دسترس نیست."}
          </p>

          <a
            href="/"
            className="
              mt-7
              block
              rounded-xl
              bg-green-600
              py-3
              text-sm
              font-bold
              text-white
              transition
              hover:bg-green-700
            "
          >
            بازگشت به Cardly
          </a>

        </div>
      </main>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <main
      dir="rtl"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#f7faf8]
      "
    >

      {/* =================================================
          BACKGROUND DECORATION
      ================================================= */}

      <div
        className="
          pointer-events-none
          absolute
          -left-40
          -top-40
          h-96
          w-96
          rounded-full
          bg-green-100/50
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -bottom-40
          -right-40
          h-96
          w-96
          rounded-full
          bg-green-100/40
          blur-3xl
        "
      />


      {/* =================================================
          HEADER
      ================================================= */}

      <header
        className="
          relative
          z-10
          mx-auto
          flex
          max-w-6xl
          items-center
          justify-between
          px-5
          py-5
          sm:px-8
        "
      >

        <div
          className="
            flex
            items-center
            gap-2
          "
        >

          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              bg-green-600
              text-lg
              text-white
              shadow-lg
              shadow-green-100
            "
          >
            C
          </div>

          <span
            className="
              text-lg
              font-black
              text-gray-900
            "
          >
            Cardly
          </span>

        </div>


        <div
          className="
            flex
            items-center
            gap-2
          "
        >

          <button
            onClick={shareCard}
            className="
              rounded-xl
              border
              border-gray-200
              bg-white
              px-4
              py-2.5
              text-sm
              font-medium
              text-gray-700
              shadow-sm
              transition
              hover:border-green-300
              hover:text-green-600
            "
          >
            ↗ اشتراک
          </button>

          <button
            onClick={copyLink}
            className="
              hidden
              rounded-xl
              bg-green-600
              px-4
              py-2.5
              text-sm
              font-bold
              text-white
              shadow-sm
              transition
              hover:bg-green-700
              sm:block
            "
          >
            {copied
              ? "✓ کپی شد"
              : "کپی لینک"}
          </button>

        </div>

      </header>


      {/* =================================================
          CARD
      ================================================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          max-w-6xl
          justify-center
          px-4
          pb-16
          pt-6
          sm:px-8
          sm:pt-12
        "
      >

        <article
          className="
            w-full
            max-w-2xl
            overflow-hidden
            rounded-[2.5rem]
            bg-white
            shadow-2xl
            shadow-gray-200/60
          "
        >

          {/* =================================================
              HERO
          ================================================= */}

          <div
            className="
              relative
              min-h-[650px]
              overflow-hidden
              px-7
              py-12
              text-white
              sm:px-12
              sm:py-16
            "
            style={{
              background:
                card.image
                  ? undefined
                  : card.background ||
                    "#166534",

              backgroundImage:
                card.image
                  ? `
                    linear-gradient(
                      rgba(0,0,0,.20),
                      rgba(0,0,0,.50)
                    ),
                    url(${card.image})
                  `
                  : undefined,

              backgroundSize:
                "cover",

              backgroundPosition:
                "center",
            }}
          >

            {/* Decorative circles */}

            <div
              className="
                absolute
                -left-24
                -top-24
                h-64
                w-64
                rounded-full
                border
                border-white/10
              "
            />

            <div
              className="
                absolute
                -right-32
                -top-20
                h-80
                w-80
                rounded-full
                border
                border-white/10
              "
            />

            <div
              className="
                absolute
                -bottom-32
                -left-20
                h-80
                w-80
                rounded-full
                border
                border-white/10
              "
            />


            {/* Content */}

            <div
              className="
                relative
                flex
                min-h-[560px]
                flex-col
                text-center
              "
            >

              {/* Type */}

              <div>

                <div
                  className="
                    mx-auto
                    mb-6
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-3xl
                    border
                    border-white/20
                    bg-white/10
                    text-3xl
                    shadow-lg
                    backdrop-blur
                  "
                >
                  {card.type ===
                  "invitation"
                    ? "💌"
                    : "📨"}
                </div>

                <p
                  className="
                    text-[10px]
                    font-medium
                    uppercase
                    tracking-[0.4em]
                    text-white/60
                  "
                >
                  {card.type ===
                  "invitation"
                    ? "INVITATION"
                    : "POSTCARD"}
                </p>

              </div>


              {/* Title */}

              <div className="mt-8">

                <h1
                  className="
                    break-words
                    text-4xl
                    font-black
                    leading-tight
                    sm:text-5xl
                  "
                >
                  {card.title ||
                    "یک کارت برای شما"}
                </h1>

                {card.receiver_name && (
                  <p
                    className="
                      mt-5
                      text-sm
                      text-white/75
                    "
                  >
                    برای{" "}
                    <span
                      className="
                        font-bold
                        text-white
                      "
                    >
                      {card.receiver_name}
                    </span>
                  </p>
                )}

              </div>


              {/* Description */}

              {card.description && (
                <p
                  className="
                    mx-auto
                    mt-6
                    max-w-md
                    text-sm
                    leading-7
                    text-white/70
                  "
                >
                  {card.description}
                </p>
              )}


              {/* Message */}

              {card.message && (
                <div
                  className="
                    mx-auto
                    mt-9
                    w-full
                    max-w-lg
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/10
                    p-6
                    backdrop-blur-md
                  "
                >

                  <p
                    className="
                      whitespace-pre-wrap
                      text-sm
                      leading-8
                      text-white/90
                      sm:text-base
                    "
                  >
                    {card.message}
                  </p>

                </div>
              )}


              {/* =================================================
                  EVENT INFO
              ================================================= */}

              {card.type ===
                "invitation" &&
                (
                  card.event_date ||
                  card.event_time ||
                  card.location
                ) && (

                  <div
                    className="
                      mx-auto
                      mt-8
                      w-full
                      max-w-lg
                      rounded-3xl
                      border
                      border-white/10
                      bg-black/10
                      p-5
                      backdrop-blur-md
                    "
                  >

                    <div
                      className="
                        grid
                        grid-cols-1
                        gap-4
                        text-sm
                        sm:grid-cols-2
                      "
                    >

                      {card.event_date && (
                        <div
                          className="
                            flex
                            items-center
                            justify-center
                            gap-2
                          "
                        >
                          <span>
                            📅
                          </span>

                          <span>
                            {card.event_date}
                          </span>
                        </div>
                      )}


                      {card.event_time && (
                        <div
                          className="
                            flex
                            items-center
                            justify-center
                            gap-2
                          "
                        >
                          <span>
                            🕐
                          </span>

                          <span>
                            {card.event_time}
                          </span>
                        </div>
                      )}


                      {card.location && (
                        <div
                          className="
                            flex
                            items-center
                            justify-center
                            gap-2
                            sm:col-span-2
                          "
                        >
                          <span>
                            📍
                          </span>

                          <span>
                            {card.location}
                          </span>
                        </div>
                      )}

                    </div>

                  </div>

                )}


              {/* Sender */}

              {card.sender_name && (
                <div
                  className="
                    mt-auto
                    pt-12
                  "
                >

                  <p
                    className="
                      text-xs
                      text-white/50
                    "
                  >
                    با عشق
                  </p>

                  <p
                    className="
                      mt-2
                      text-base
                      font-bold
                    "
                  >
                    {card.sender_name}
                  </p>

                </div>
              )}

            </div>

          </div>


          {/* =================================================
              BOTTOM SECTION
          ================================================= */}

          <div
            className="
              bg-white
              px-6
              py-7
              sm:px-10
            "
          >

            {/* QR */}

            {card.qr_code && (
              <div
                className="
                  mb-7
                  flex
                  flex-col
                  items-center
                  border-b
                  border-gray-100
                  pb-7
                "
              >

                <p
                  className="
                    mb-4
                    text-xs
                    text-gray-400
                  "
                >
                  برای مشاهده سریع کارت اسکن کنید
                </p>

                <div
                  className="
                    rounded-2xl
                    border
                    border-gray-100
                    bg-white
                    p-3
                    shadow-sm
                  "
                >

                  <img
                    src={card.qr_code}
                    alt="QR Code"
                    className="
                      h-32
                      w-32
                    "
                  />

                </div>

              </div>
            )}


            {/* Share */}

            <div
              className="
                flex
                flex-col
                items-center
                gap-4
                text-center
              "
            >

              <div>

                <p
                  className="
                    text-sm
                    font-bold
                    text-gray-900
                  "
                >
                  این کارت را به اشتراک بگذارید
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-gray-400
                  "
                >
                  لینک کارت را برای دوستان خود ارسال کنید.
                </p>

              </div>


              <div
                className="
                  flex
                  w-full
                  max-w-sm
                  gap-2
                "
              >

                <button
                  onClick={shareCard}
                  className="
                    flex-1
                    rounded-xl
                    bg-green-600
                    py-3
                    text-sm
                    font-bold
                    text-white
                    transition
                    hover:bg-green-700
                  "
                >
                  ↗ اشتراک‌گذاری
                </button>

                <button
                  onClick={copyLink}
                  className="
                    rounded-xl
                    border
                    border-gray-200
                    px-5
                    py-3
                    text-sm
                    font-medium
                    text-gray-700
                    transition
                    hover:border-green-300
                    hover:text-green-600
                  "
                >
                  {copied
                    ? "✓"
                    : "کپی"}
                </button>

              </div>

            </div>

          </div>

        </article>

      </div>


      {/* =================================================
          FOOTER
      ================================================= */}

      <footer
        className="
          relative
          z-10
          pb-10
          text-center
        "
      >

        <p
          className="
            text-xs
            text-gray-400
          "
        >
          ساخته شده با ❤️ توسط Cardly
        </p>

      </footer>

    </main>
  );
}

