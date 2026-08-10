"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  QRCodeCanvas,
} from "qrcode.react";

// =====================================================
// TYPES
// =====================================================

type CardType =
  | "invitation"
  | "postcard";

type Card = {
  id: string;
  user_id: string;

  type: CardType;

  title: string | null;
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

// =====================================================
// PAGE
// =====================================================

export default function CardDetailsPage() {
  const router = useRouter();
  const params = useParams();

  const id =
    typeof params.id === "string"
      ? params.id
      : Array.isArray(params.id)
      ? params.id[0]
      : "";

  // ===================================================
  // STATE
  // ===================================================

  const [card, setCard] =
    useState<Card | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [deleting, setDeleting] =
    useState(false);

  const [error, setError] =
    useState("");

  const [copied, setCopied] =
    useState(false);

  // ===================================================
  // PUBLIC URL
  //
  // IMPORTANT:
  // QR CODE + SHARE LINK + PUBLIC LINK
  // ALL USE THE SAME URL
  // ===================================================

  const publicUrl = useMemo(() => {
    if (!card) return "";

    if (
      typeof window ===
      "undefined"
    ) {
      return "";
    }

    return `${window.location.origin}/card/${card.id}`;
  }, [card]);

  // ===================================================
  // GET CARD
  // ===================================================

  const getCard = async () => {
    if (!id) {
      setError(
        "شناسه کارت نامعتبر است."
      );

      setLoading(false);

      return;
    }

    try {
      setLoading(true);
      setError("");

      const response =
        await fetch(
          `/api/card?id=${encodeURIComponent(
            id
          )}`,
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
            "دریافت کارت ناموفق بود."
        );
      }

      const cardData =
        Array.isArray(result.data)
          ? result.data[0]
          : result.data;

      if (!cardData) {
        throw new Error(
          "کارت پیدا نشد."
        );
      }

      setCard(cardData);
    } catch (error) {
      console.error(
        "Get card error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "دریافت کارت ناموفق بود."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCard();
  }, [id]);

  // ===================================================
  // COPY PUBLIC LINK
  // ===================================================

  const copyLink = async () => {
    if (!publicUrl) return;

    try {
      await navigator.clipboard.writeText(
        publicUrl
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(error);

      setError(
        "کپی لینک انجام نشد."
      );
    }
  };

  // ===================================================
  // SHARE
  // ===================================================

  const shareCard = async () => {
    if (!card || !publicUrl) {
      return;
    }

    try {
      if (
        typeof navigator !==
          "undefined" &&
        navigator.share
      ) {
        await navigator.share({
          title:
            card.title ||
            "Cartly",

          text:
            card.description ||
            "یک کارت برای شما ساخته شده است.",

          url: publicUrl,
        });

        return;
      }

      await navigator.clipboard.writeText(
        publicUrl
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      // User cancelled share.
      console.log(error);
    }
  };

  // ===================================================
  // DOWNLOAD QR
  // ===================================================

  const downloadQR = () => {
    const canvas =
      document.getElementById(
        "cartly-qr"
      ) as HTMLCanvasElement | null;

    if (!canvas) {
      setError(
        "QR Code آماده نیست."
      );

      return;
    }

    const link =
      document.createElement("a");

    link.download = `cartly-${card?.id}.png`;

    link.href =
      canvas.toDataURL(
        "image/png"
      );

    link.click();
  };

  // ===================================================
  // DELETE
  // ===================================================

  const deleteCard = async () => {
    if (!card) return;

    const confirmed =
      window.confirm(
        "آیا مطمئن هستید که می‌خواهید این کارت را حذف کنید؟"
      );

    if (!confirmed) {
      return;
    }

    try {
      setDeleting(true);
      setError("");

      const response =
        await fetch(
          `/api/card?id=${encodeURIComponent(
            card.id
          )}`,
          {
            method: "DELETE",
          }
        );

      const result =
        await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "حذف کارت ناموفق بود."
        );
      }

      router.push(
        "/dashboard/cards"
      );

      router.refresh();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "حذف کارت انجام نشد."
      );

      setDeleting(false);
    }
  };

  // ===================================================
  // LOADING
  // ===================================================

  if (loading) {
    return (
      <main
        dir="rtl"
        className="
          min-h-screen
          bg-gray-50
          px-5
          py-8
        "
      >
        <div
          className="
            mx-auto
            max-w-7xl
          "
        >
          <div
            className="
              h-10
              w-48
              animate-pulse
              rounded-xl
              bg-gray-200
            "
          />

          <div
            className="
              mt-8
              grid
              grid-cols-1
              gap-6
              xl:grid-cols-[1fr_420px]
            "
          >
            <div
              className="
                h-[700px]
                animate-pulse
                rounded-[2rem]
                bg-gray-200
              "
            />

            <div
              className="
                h-[500px]
                animate-pulse
                rounded-[2rem]
                bg-gray-200
              "
            />
          </div>
        </div>
      </main>
    );
  }

  // ===================================================
  // NOT FOUND
  // ===================================================

  if (!card) {
    return (
      <main
        dir="rtl"
        className="
          flex
          min-h-screen
          items-center
          justify-center
          bg-gray-50
          px-5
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
            shadow-sm
          "
        >
          <div className="text-6xl">
            💔
          </div>

          <h1
            className="
              mt-5
              text-xl
              font-black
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
              "این کارت وجود ندارد یا حذف شده است."}
          </p>

          <button
            onClick={() =>
              router.push(
                "/dashboard/cards"
              )
            }
            className="
              mt-6
              w-full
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
            بازگشت به کارت‌ها
          </button>
        </div>
      </main>
    );
  }

  // ===================================================
  // PAGE
  // ===================================================

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-gray-50
        px-5
        py-8
      "
    >
      <div
        className="
          mx-auto
          max-w-7xl
        "
      >

        {/* ============================================
            HEADER
        ============================================ */}

        <div
          className="
            mb-8
            flex
            flex-col
            gap-5
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>

            <button
              onClick={() =>
                router.push(
                  "/dashboard/cards"
                )
              }
              className="
                mb-4
                text-sm
                font-medium
                text-gray-500
                transition
                hover:text-green-600
              "
            >
              ← بازگشت به کارت‌ها
            </button>

            <div
              className="
                flex
                flex-wrap
                items-center
                gap-3
              "
            >
              <h1
                className="
                  text-2xl
                  font-black
                  text-gray-900
                  sm:text-3xl
                "
              >
                {card.title ||
                  "کارت بدون عنوان"}
              </h1>

              <span
                className="
                  rounded-full
                  bg-green-50
                  px-3
                  py-1.5
                  text-xs
                  font-bold
                  text-green-600
                "
              >
                {card.type ===
                "invitation"
                  ? "دعوت‌نامه"
                  : "کارت‌پستال"}
              </span>
            </div>

            <p
              className="
                mt-2
                text-sm
                text-gray-500
              "
            >
              مدیریت، اشتراک‌گذاری و مشاهده کارت
            </p>
          </div>

          <div
            className="
              flex
              flex-wrap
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
                py-3
                text-sm
                font-bold
                text-gray-700
                shadow-sm
                transition
                hover:border-green-300
                hover:text-green-600
              "
            >
              ↗ اشتراک‌گذاری
            </button>

            <button
              onClick={() =>
                router.push(
                  `/dashboard/cards/${card.id}/edit`
                )
              }
              className="
                rounded-xl
                bg-green-600
                px-4
                py-3
                text-sm
                font-bold
                text-white
                shadow-sm
                transition
                hover:bg-green-700
              "
            >
              ✎ ویرایش کارت
            </button>
          </div>
        </div>

        {/* ============================================
            ERROR
        ============================================ */}

        {error && (
          <div
            className="
              mb-6
              rounded-2xl
              border
              border-red-100
              bg-red-50
              p-4
              text-sm
              text-red-600
            "
          >
            {error}
          </div>
        )}

        {/* ============================================
            MAIN GRID
        ============================================ */}

        <div
          className="
            grid
            grid-cols-1
            gap-6
            xl:grid-cols-[1fr_420px]
          "
        >

          {/* ==========================================
              CARD PREVIEW
          ========================================== */}

          <section
            className="
              rounded-[2rem]
              border
              border-gray-100
              bg-white
              p-4
              shadow-sm
              sm:p-6
            "
          >
            <div
              className="
                mb-5
                flex
                items-center
                justify-between
              "
            >
              <div>
                <h2
                  className="
                    font-black
                    text-gray-900
                  "
                >
                  پیش‌نمایش کارت
                </h2>

                <p
                  className="
                    mt-1
                    text-xs
                    text-gray-400
                  "
                >
                  نمایی که گیرنده مشاهده می‌کند
                </p>
              </div>

              <span
                className="
                  rounded-full
                  bg-green-50
                  px-3
                  py-1
                  text-xs
                  font-black
                  text-green-600
                "
              >
                LIVE
              </span>
            </div>

            <div
              className="
                mx-auto
                max-w-xl
                overflow-hidden
                rounded-[2rem]
                shadow-2xl
              "
            >
              <div
                className="
                  relative
                  min-h-[650px]
                  overflow-hidden
                  p-8
                  text-white
                  sm:p-12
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
                          rgba(0,0,0,.25),
                          rgba(0,0,0,.45)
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

                {/* Decorative */}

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
                    -bottom-24
                    -right-24
                    h-72
                    w-72
                    rounded-full
                    border
                    border-white/10
                  "
                />

                <div
                  className="
                    relative
                    flex
                    min-h-[570px]
                    flex-col
                    justify-center
                    text-center
                  "
                >

                  <div className="mb-7 text-5xl">
                    {card.type ===
                    "invitation"
                      ? "💌"
                      : "📨"}
                  </div>

                  <p
                    className="
                      text-xs
                      uppercase
                      tracking-[0.35em]
                      text-white/60
                    "
                  >
                    {card.type ===
                    "invitation"
                      ? "INVITATION"
                      : "POSTCARD"}
                  </p>

                  <h2
                    className="
                      mt-5
                      break-words
                      text-3xl
                      font-black
                      leading-tight
                      sm:text-4xl
                    "
                  >
                    {card.title ||
                      "عنوان کارت"}
                  </h2>

                  {card.receiver_name && (
                    <p
                      className="
                        mt-5
                        text-sm
                        text-white/80
                      "
                    >
                      برای{" "}
                      <strong>
                        {card.receiver_name}
                      </strong>
                    </p>
                  )}

                  {card.description && (
                    <p
                      className="
                        mx-auto
                        mt-5
                        max-w-md
                        text-sm
                        leading-7
                        text-white/70
                      "
                    >
                      {card.description}
                    </p>
                  )}

                  {card.message && (
                    <div
                      className="
                        mx-auto
                        mt-8
                        max-w-md
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/10
                        p-5
                        backdrop-blur-md
                      "
                    >
                      <p
                        className="
                          whitespace-pre-wrap
                          text-sm
                          leading-8
                          text-white/90
                        "
                      >
                        {card.message}
                      </p>
                    </div>
                  )}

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
                          mt-7
                          w-full
                          max-w-md
                          rounded-2xl
                          border
                          border-white/10
                          bg-black/10
                          p-5
                          backdrop-blur
                        "
                      >
                        <div
                          className="
                            grid
                            grid-cols-1
                            gap-3
                            text-sm
                            sm:grid-cols-2
                          "
                        >
                          {card.event_date && (
                            <div>
                              📅{" "}
                              {card.event_date}
                            </div>
                          )}

                          {card.event_time && (
                            <div>
                              🕐{" "}
                              {card.event_time}
                            </div>
                          )}

                          {card.location && (
                            <div
                              className="
                                sm:col-span-2
                              "
                            >
                              📍{" "}
                              {card.location}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                  {card.sender_name && (
                    <div
                      className="
                        mt-auto
                        pt-10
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
                          mt-1
                          text-sm
                          font-bold
                        "
                      >
                        {card.sender_name}
                      </p>
                    </div>
                  )}

                </div>
              </div>
            </div>
          </section>

          {/* ==========================================
              SIDEBAR
          ========================================== */}

          <aside
            className="
              space-y-6
              xl:sticky
              xl:top-8
              xl:self-start
            "
          >

            {/* ========================================
                PUBLIC LINK
            ======================================== */}

            <section
              className="
                rounded-[2rem]
                border
                border-gray-100
                bg-white
                p-6
                shadow-sm
              "
            >
              <div
                className="
                  mb-5
                  flex
                  items-center
                  gap-3
                "
              >
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-2xl
                    bg-green-50
                    text-xl
                  "
                >
                  🔗
                </div>

                <div>
                  <h2 className="font-black">
                    لینک عمومی
                  </h2>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-gray-400
                    "
                  >
                    لینک اختصاصی این کارت
                  </p>
                </div>
              </div>

              <div
                className="
                  rounded-xl
                  bg-gray-50
                  p-4
                "
              >
                <p
                  dir="ltr"
                  className="
                    break-all
                    text-xs
                    leading-6
                    text-gray-500
                  "
                >
                  {publicUrl}
                </p>
              </div>

              <button
                onClick={copyLink}
                className="
                  mt-3
                  w-full
                  rounded-xl
                  bg-green-600
                  py-3
                  text-sm
                  font-black
                  text-white
                  transition
                  hover:bg-green-700
                "
              >
                {copied
                  ? "✓ لینک کپی شد"
                  : "کپی لینک عمومی"}
              </button>
            </section>

            {/* ========================================
                QR CODE
            ======================================== */}

            <section
              className="
                rounded-[2rem]
                border
                border-gray-100
                bg-white
                p-6
                shadow-sm
              "
            >
              <div
                className="
                  mb-5
                  flex
                  items-center
                  gap-3
                "
              >
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-2xl
                    bg-green-50
                    text-xl
                  "
                >
                  ▦
                </div>

                <div>
                  <h2 className="font-black">
                    QR Code
                  </h2>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-gray-400
                    "
                  >
                    مستقیماً به لینک عمومی کارت
                  </p>
                </div>
              </div>

              <div
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gray-50
                  p-6
                "
              >

                {publicUrl ? (
                  <>
                    <div
                      className="
                        rounded-2xl
                        bg-white
                        p-4
                        shadow-sm
                      "
                    >
                      <QRCodeCanvas
                        id="cartly-qr"
                        value={publicUrl}
                        size={220}
                        level="H"
                        includeMargin
                      />
                    </div>

                    <p
                      className="
                        mt-4
                        text-center
                        text-xs
                        leading-6
                        text-gray-400
                      "
                    >
                      با اسکن این QR Code،
                      کاربر مستقیماً وارد
                      صفحه عمومی این کارت می‌شود.
                    </p>

                    <button
                      onClick={downloadQR}
                      className="
                        mt-4
                        w-full
                        rounded-xl
                        border
                        border-gray-200
                        bg-white
                        py-3
                        text-sm
                        font-bold
                        text-gray-700
                        transition
                        hover:border-green-300
                        hover:text-green-600
                      "
                    >
                      ↓ دانلود QR Code
                    </button>
                  </>
                ) : (
                  <div
                    className="
                      py-10
                      text-center
                      text-sm
                      text-gray-400
                    "
                  >
                    در حال ساخت QR Code...
                  </div>
                )}

              </div>
            </section>

            {/* ========================================
                INFORMATION
            ======================================== */}

            <section
              className="
                rounded-[2rem]
                border
                border-gray-100
                bg-white
                p-6
                shadow-sm
              "
            >
              <h2
                className="
                  mb-5
                  font-black
                  text-gray-900
                "
              >
                اطلاعات کارت
              </h2>

              <div className="space-y-1">

                <InfoRow
                  label="نوع"
                  value={
                    card.type ===
                    "invitation"
                      ? "دعوت‌نامه"
                      : "کارت‌پستال"
                  }
                />

                <InfoRow
                  label="شناسه"
                  value={card.id}
                  direction="ltr"
                />

                <InfoRow
                  label="لینک"
                  value={`/card/${card.id}`}
                  direction="ltr"
                />

                <InfoRow
                  label="تاریخ ساخت"
                  value={formatDate(
                    card.created_at
                  )}
                />

                <InfoRow
                  label="آخرین تغییر"
                  value={formatDate(
                    card.updated_at
                  )}
                />

              </div>
            </section>

            {/* ========================================
                DELETE
            ======================================== */}

            <section
              className="
                rounded-[2rem]
                border
                border-red-100
                bg-white
                p-6
              "
            >
              <h2
                className="
                  font-black
                  text-red-600
                "
              >
                حذف کارت
              </h2>

              <p
                className="
                  mt-2
                  text-xs
                  leading-6
                  text-gray-500
                "
              >
                بعد از حذف کارت، اطلاعات آن
                قابل بازگردانی نخواهد بود.
              </p>

              <button
                onClick={deleteCard}
                disabled={deleting}
                className="
                  mt-4
                  w-full
                  rounded-xl
                  border
                  border-red-200
                  py-3
                  text-sm
                  font-bold
                  text-red-600
                  transition
                  hover:bg-red-50
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                {deleting
                  ? "در حال حذف..."
                  : "حذف کارت"}
              </button>
            </section>

          </aside>
        </div>
      </div>
    </main>
  );
}

// =====================================================
// INFO ROW
// =====================================================

function InfoRow({
  label,
  value,
  direction = "rtl",
}: {
  label: string;
  value: string;
  direction?: "rtl" | "ltr";
}) {
  return (
    <div
      className="
        flex
        items-start
        justify-between
        gap-5
        border-b
        border-gray-50
        py-3.5
        last:border-0
      "
    >
      <span
        className="
          shrink-0
          text-xs
          text-gray-400
        "
      >
        {label}
      </span>

      <span
        dir={direction}
        className="
          max-w-[240px]
          break-all
          text-left
          text-xs
          font-bold
          text-gray-700
        "
      >
        {value}
      </span>
    </div>
  );
}

// =====================================================
// DATE
// =====================================================

function formatDate(
  date: string
) {
  try {
    return new Intl.DateTimeFormat(
      "fa-IR",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    ).format(
      new Date(date)
    );
  } catch {
    return date;
  }
}