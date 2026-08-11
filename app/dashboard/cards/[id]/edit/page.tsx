
"use client";

import {
  FormEvent,
  ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useParams, useRouter } from "next/navigation";

import {
  toGregorian,
  toJalaali,
  jalaaliMonthLength,
} from "jalaali-js";

/* =========================================================
   CARD TYPES
========================================================= */

type CardType =
  | "invitation"
  | "postcard"
  | "flight"
  | "concert"
  | "football"
  | "cinema"
  | "membership"
  | "theater"
  | "wedding"
  | "birthday"
  | "event"
  | "ticket";

type CardLayout = "horizontal" | "vertical";

type Card = {
  id: string;
  user_id: string;

  type: CardType;
  layout: CardLayout;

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
};

type FormData = {
  type: CardType;
  layout: CardLayout;

  title: string;
  description: string;

  sender_name: string;
  receiver_name: string;

  // در UI نمایش داده نمی‌شود ولی در API حفظ می‌شود
  message: string;

  image: string;
  background: string;

  event_date: string;
  event_time: string;

  location: string;
  phone: string;

  slug: string;
  qr_code: string;
};

type PickerType = "date" | "time" | null;

/* =========================================================
   CARD TYPE OPTIONS
========================================================= */

const cardTypes: {
  value: CardType;
  icon: string;
  title: string;
  description: string;
}[] = [
  {
    value: "invitation",
    icon: "💌",
    title: "دعوت‌نامه",
    description: "مراسم و مهمانی",
  },
  {
    value: "postcard",
    icon: "📨",
    title: "کارت‌پستال",
    description: "پیام شخصی",
  },
  {
    value: "flight",
    icon: "✈️",
    title: "بلیط پرواز",
    description: "سفر و پرواز",
  },
  {
    value: "concert",
    icon: "🎵",
    title: "کنسرت",
    description: "موسیقی و اجرا",
  },
  {
    value: "football",
    icon: "⚽",
    title: "فوتبال",
    description: "مسابقه و ورزش",
  },
  {
    value: "cinema",
    icon: "🎬",
    title: "سینما",
    description: "فیلم و سینما",
  },
  {
    value: "membership",
    icon: "🎫",
    title: "عضویت",
    description: "کارت عضویت",
  },
  {
    value: "theater",
    icon: "🎭",
    title: "تئاتر",
    description: "نمایش و تئاتر",
  },
  {
    value: "wedding",
    icon: "💍",
    title: "عروسی",
    description: "جشن عروسی",
  },
  {
    value: "birthday",
    icon: "🎂",
    title: "تولد",
    description: "جشن تولد",
  },
  {
    value: "event",
    icon: "✨",
    title: "رویداد",
    description: "رویداد خاص",
  },
  {
    value: "ticket",
    icon: "🎟️",
    title: "تیکت",
    description: "بلیط و ورود",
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

const persianNumbers = [
  "۰",
  "۱",
  "۲",
  "۳",
  "۴",
  "۵",
  "۶",
  "۷",
  "۸",
  "۹",
];

function toPersianNumber(value: string | number) {
  return String(value).replace(
    /\d/g,
    (digit) => persianNumbers[Number(digit)]
  );
}

function formatJalaliDate(
  year: number,
  month: number,
  day: number
) {
  return `${toPersianNumber(day)} ${
    persianMonths[month - 1]
  } ${toPersianNumber(year)}`;
}

function formatTime(
  hour: number,
  minute: number
) {
  return `${toPersianNumber(
    String(hour).padStart(2, "0")
  )}:${toPersianNumber(
    String(minute).padStart(2, "0")
  )}`;
}

/* =========================================================
   PAGE
========================================================= */

export default function EditCardPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id as string;

  const now = new Date();

  const initialJalali = toJalaali(
    now.getFullYear(),
    now.getMonth() + 1,
    now.getDate()
  );

  /* =====================================================
     STATE
  ===================================================== */

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [picker, setPicker] =
    useState<PickerType>(null);

  const [form, setForm] = useState<FormData>({
    type: "invitation",
    layout: "vertical",

    title: "",
    description: "",

    sender_name: "",
    receiver_name: "",

    message: "",

    image: "",
    background: "#166534",

    event_date: "",
    event_time: "",

    location: "",
    phone: "",

    slug: "",
    qr_code: "",
  });

  /* =====================================================
     DATE STATE
  ===================================================== */

  const [dateYear, setDateYear] = useState(
    initialJalali.jy
  );

  const [dateMonth, setDateMonth] = useState(
    initialJalali.jm
  );

  const [dateDay, setDateDay] = useState(
    initialJalali.jd
  );

  /* =====================================================
     TIME STATE
  ===================================================== */

  const [timeHour, setTimeHour] = useState(
    now.getHours()
  );

  const [timeMinute, setTimeMinute] = useState(
    now.getMinutes()
  );

  /* =====================================================
     GET CARD
  ===================================================== */

  useEffect(() => {
    if (!id) return;

    const getCard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/card?id=${id}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error ||
              "دریافت کارت ناموفق بود."
          );
        }

        const card: Card = Array.isArray(
          result.data
        )
          ? result.data[0]
          : result.data;

        if (!card) {
          throw new Error(
            "کارت پیدا نشد."
          );
        }

        setForm({
          type:
            card.type ||
            "invitation",

          layout:
            card.layout ||
            "vertical",

          title:
            card.title ||
            "",

          description:
            card.description ||
            "",

          sender_name:
            card.sender_name ||
            "",

          receiver_name:
            card.receiver_name ||
            "",

          message:
            card.message ||
            "",

          image:
            card.image ||
            "",

          background:
            card.background ||
            "#166534",

          event_date:
            card.event_date ||
            "",

          event_time:
            card.event_time ||
            "",

          location:
            card.location ||
            "",

          phone:
            card.phone ||
            "",

          slug:
            card.slug ||
            "",

          qr_code:
            card.qr_code ||
            "",
        });

        /* ---------------------------------------------
           LOAD EXISTING DATE
        --------------------------------------------- */

        if (card.event_date) {
          const parts = card.event_date
            .split("-")
            .map(Number);

          if (
            parts.length === 3 &&
            parts.every(
              (item) => !Number.isNaN(item)
            )
          ) {
            const [gy, gm, gd] = parts;

            const jalali = toJalaali(
              gy,
              gm,
              gd
            );

            setDateYear(jalali.jy);
            setDateMonth(jalali.jm);
            setDateDay(jalali.jd);
          }
        }

        /* ---------------------------------------------
           LOAD EXISTING TIME
        --------------------------------------------- */

        if (card.event_time) {
          const [
            hour,
            minute,
          ] = card.event_time
            .split(":")
            .map(Number);

          if (!Number.isNaN(hour)) {
            setTimeHour(hour);
          }

          if (!Number.isNaN(minute)) {
            setTimeMinute(minute);
          }
        }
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

  /* =====================================================
     DATE DAYS
  ===================================================== */

  const days = useMemo(() => {
    const length =
      jalaaliMonthLength(
        dateYear,
        dateMonth
      );

    return Array.from(
      { length },
      (_, index) => index + 1
    );
  }, [dateYear, dateMonth]);

  /* =====================================================
     YEARS
  ===================================================== */

  const years = useMemo(() => {
    return Array.from(
      { length: 21 },
      (_, index) =>
        initialJalali.jy - 5 + index
    );
  }, [initialJalali.jy]);

  /* =====================================================
     FIX INVALID DAY
  ===================================================== */

  useEffect(() => {
    const maxDay =
      jalaaliMonthLength(
        dateYear,
        dateMonth
      );

    if (dateDay > maxDay) {
      setDateDay(maxDay);
    }
  }, [
    dateYear,
    dateMonth,
    dateDay,
  ]);

  /* =====================================================
     UPDATE FIELD
  ===================================================== */

  const updateField = <
    K extends keyof FormData
  >(
    field: K,
    value: FormData[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  /* =====================================================
     CONFIRM DATE
  ===================================================== */

  const confirmDate = () => {
    const gregorian = toGregorian(
      dateYear,
      dateMonth,
      dateDay
    );

    const month = String(
      gregorian.gm
    ).padStart(2, "0");

    const day = String(
      gregorian.gd
    ).padStart(2, "0");

    updateField(
      "event_date",
      `${gregorian.gy}-${month}-${day}`
    );

    setPicker(null);
  };

  /* =====================================================
     CONFIRM TIME
  ===================================================== */

  const confirmTime = () => {
    updateField(
      "event_time",
      `${String(timeHour).padStart(
        2,
        "0"
      )}:${String(timeMinute).padStart(
        2,
        "0"
      )}`
    );

    setPicker(null);
  };

  /* =====================================================
     SAVE
  ===================================================== */

  const handleSubmit = async (
    event: FormEvent
  ) => {
    event.preventDefault();

    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const response = await fetch(
        `/api/card?id=${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(form),
        }
      );

      const result =
        await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "ذخیره تغییرات ناموفق بود."
        );
      }

      setSuccess(
        "تغییرات با موفقیت ذخیره شد."
      );

      setTimeout(() => {
        router.push(
          `/dashboard/cards/${id}`
        );

        router.refresh();
      }, 700);
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "خطایی هنگام ذخیره رخ داد."
      );
    } finally {
      setSaving(false);
    }
  };

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <main
        dir="rtl"
        className="
          min-h-screen
          bg-[#f8f9f8]
          px-4
          pt-5
        "
      >
        <div
          className="
            mx-auto
            flex
            min-h-[70vh]
            max-w-2xl
            items-center
            justify-center
          "
        >
          <div className="text-center">
            <div
              className="
                mx-auto
                h-9
                w-9
                animate-spin
                rounded-full
                border-[3px]
                border-green-100
                border-t-green-600
              "
            />

            <p
              className="
                mt-3
                text-xs
                text-gray-400
              "
            >
              در حال دریافت کارت...
            </p>
          </div>
        </div>
      </main>
    );
  }

  /* =====================================================
     ERROR
  ===================================================== */

  if (error && !form.title) {
    return (
      <main
        dir="rtl"
        className="
          min-h-screen
          bg-[#f8f9f8]
          px-4
          pt-5
        "
      >
        <div
          className="
            mx-auto
            mt-20
            max-w-md
            rounded-2xl
            border
            border-gray-200
            bg-white
            p-6
            text-center
          "
        >
          <div className="text-3xl">
            ⚠️
          </div>

          <h1
            className="
              mt-4
              text-lg
              font-black
              text-black
            "
          >
            کارت پیدا نشد
          </h1>

          <p
            className="
              mt-2
              text-xs
              text-red-500
            "
          >
            {error}
          </p>

          <button
            type="button"
            onClick={() =>
              router.back()
            }
            className="
              mt-5
              rounded-xl
              bg-green-600
              px-6
              py-2.5
              text-xs
              font-black
              text-white
            "
          >
            بازگشت
          </button>
        </div>
      </main>
    );
  }

  /* =====================================================
     PAGE
  ===================================================== */

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-[#f8f9f8]
        px-4
        pb-8
        pt-4
        sm:px-6
        sm:pt-5
      "
    >
      <div className="mx-auto max-w-2xl">

        {/* HEADER */}

        <header className="mb-5">
          <button
            type="button"
            onClick={() =>
              router.back()
            }
            className="
              mb-4
              text-xs
              font-bold
              text-gray-400
              transition
              hover:text-green-600
            "
          >
            ← بازگشت
          </button>

          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <div>
              <div
                className="
                  mb-1
                  text-[9px]
                  font-black
                  tracking-[0.3em]
                  text-green-600
                "
              >
                CARDLY
              </div>

              <h1
                className="
                  text-2xl
                  font-black
                  tracking-tight
                  text-black
                "
              >
                ویرایش کارت
              </h1>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-400
                "
              >
                اطلاعات و ظاهر کارت خود را
                ویرایش کنید.
              </p>
            </div>

            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-green-600
                text-sm
                text-white
              "
            >
              ✦
            </div>
          </div>
        </header>

        {/* FORM */}

        <form
          id="edit-card-form"
          onSubmit={handleSubmit}
          className="
            overflow-hidden
            rounded-[1.35rem]
            border
            border-gray-200
            bg-white
            shadow-[0_10px_40px_rgba(0,0,0,0.035)]
          "
        >

          {/* ===========================================
              CARD TYPE
          =========================================== */}

          <section className="p-4 sm:p-5">
            <SectionTitle
              title="نوع کارت"
              description="استایل کارت را انتخاب کنید."
            />

            <div
              className="
                mt-4
                grid
                grid-cols-2
                gap-2
                sm:grid-cols-3
              "
            >
              {cardTypes.map((item) => (
                <TypeButton
                  key={item.value}
                  active={
                    form.type ===
                    item.value
                  }
                  icon={item.icon}
                  title={item.title}
                  description={
                    item.description
                  }
                  onClick={() =>
                    updateField(
                      "type",
                      item.value
                    )
                  }
                />
              ))}
            </div>
          </section>

          <Divider />

          {/* ===========================================
              CARD LAYOUT
          =========================================== */}

          <section className="p-4 sm:p-5">
            <SectionTitle
              title="جهت کارت"
              description="چیدمان کارت را انتخاب کنید."
            />

            <div
              className="
                mt-4
                grid
                grid-cols-2
                gap-2
              "
            >
              <LayoutButton
                active={
                  form.layout ===
                  "vertical"
                }
                icon="▯"
                title="عمودی"
                description="مناسب کارت‌های عمودی"
                onClick={() =>
                  updateField(
                    "layout",
                    "vertical"
                  )
                }
              />

              <LayoutButton
                active={
                  form.layout ===
                  "horizontal"
                }
                icon="▭"
                title="افقی"
                description="مناسب کارت‌های افقی"
                onClick={() =>
                  updateField(
                    "layout",
                    "horizontal"
                  )
                }
              />
            </div>
          </section>

          <Divider />

          {/* ===========================================
              BASIC INFO
          =========================================== */}

          <section className="p-4 sm:p-5">
            <SectionTitle
              title="اطلاعات"
              description="اطلاعات اصلی کارت."
            />

            <div
              className="
                mt-4
                grid
                gap-3
                sm:grid-cols-2
              "
            >
              <CompactInput
                label="عنوان"
                value={form.title}
                onChange={(value) =>
                  updateField(
                    "title",
                    value
                  )
                }
                placeholder="مثلاً جشن تولد"
                required
              />

              <CompactInput
                label="فرستنده"
                value={
                  form.sender_name
                }
                onChange={(value) =>
                  updateField(
                    "sender_name",
                    value
                  )
                }
                placeholder="نام شما"
              />

              <CompactInput
                label="گیرنده"
                value={
                  form.receiver_name
                }
                onChange={(value) =>
                  updateField(
                    "receiver_name",
                    value
                  )
                }
                placeholder="نام گیرنده"
              />

              <CompactInput
                label="شماره تماس"
                value={form.phone}
                onChange={(value) =>
                  updateField(
                    "phone",
                    value
                  )
                }
                placeholder="0912..."
                dir="ltr"
              />
            </div>

            <div className="mt-3">
              <label
                className="
                  mb-1.5
                  block
                  text-[11px]
                  font-bold
                  text-gray-700
                "
              >
                توضیحات
              </label>

              <textarea
                value={
                  form.description
                }
                onChange={(event) =>
                  updateField(
                    "description",
                    event.target.value
                  )
                }
                rows={2}
                placeholder="توضیح کوتاه..."
                className="
                  w-full
                  resize-none
                  rounded-xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-3
                  py-2.5
                  text-xs
                  font-medium
                  text-black
                  caret-green-600
                  outline-none
                  transition
                  placeholder:text-gray-400
                  focus:border-green-400
                  focus:bg-white
                  focus:ring-4
                  focus:ring-green-50
                "
              />
            </div>
          </section>

          <Divider />

          {/* ===========================================
              EVENT
          =========================================== */}

          <section className="p-4 sm:p-5">
            <SectionTitle
              title="زمان و مکان"
              description="اطلاعات رویداد."
            />

            <div
              className="
                mt-4
                grid
                gap-3
                sm:grid-cols-3
              "
            >
              <SelectButton
                label="تاریخ"
                value={
                  form.event_date
                    ? formatStoredDate(
                        form.event_date
                      )
                    : ""
                }
                placeholder="انتخاب تاریخ"
                icon="▣"
                onClick={() =>
                  setPicker("date")
                }
              />

              <SelectButton
                label="ساعت"
                value={
                  form.event_time
                    ? formatStoredTime(
                        form.event_time
                      )
                    : ""
                }
                placeholder="انتخاب ساعت"
                icon="◷"
                onClick={() =>
                  setPicker("time")
                }
                dir="ltr"
              />

              <CompactInput
                label="مکان"
                value={
                  form.location
                }
                onChange={(value) =>
                  updateField(
                    "location",
                    value
                  )
                }
                placeholder="مثلاً تهران"
              />
            </div>
          </section>

          {/* ===========================================
              MESSAGES
          =========================================== */}

          {(success || error) && (
            <div className="px-4 pb-4 sm:px-5">
              {success && (
                <div
                  className="
                    rounded-xl
                    bg-green-50
                    px-3
                    py-2.5
                    text-center
                    text-xs
                    font-medium
                    text-green-700
                  "
                >
                  ✓ {success}
                </div>
              )}

              {error && (
                <div
                  className="
                    rounded-xl
                    bg-red-50
                    px-3
                    py-2.5
                    text-center
                    text-xs
                    font-medium
                    text-red-600
                  "
                >
                  {error}
                </div>
              )}
            </div>
          )}

          {/* ===========================================
              FOOTER
          =========================================== */}

          <div
            className="
              flex
              flex-col-reverse
              gap-2
              border-t
              border-gray-100
              bg-gray-50
              p-4
              sm:flex-row
              sm:justify-end
            "
          >
            <button
              type="button"
              disabled={saving}
              onClick={() =>
                router.back()
              }
              className="
                rounded-xl
                border
                border-gray-200
                bg-white
                px-6
                py-3
                text-xs
                font-bold
                text-gray-500
                transition
                hover:bg-gray-100
              "
            >
              انصراف
            </button>

            <button
              type="submit"
              disabled={saving}
              className="
                rounded-xl
                bg-green-600
                px-7
                py-3
                text-xs
                font-black
                text-white
                shadow-md
                shadow-green-100
                transition
                hover:bg-green-700
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {saving
                ? "در حال ذخیره..."
                : "ذخیره تغییرات ←"}
            </button>
          </div>
        </form>
      </div>

      {/* ===============================================
          DATE BOTTOM SHEET
      =============================================== */}

      {picker === "date" && (
        <BottomSheet
          title="انتخاب تاریخ"
          onClose={() =>
            setPicker(null)
          }
        >
          <div className="mb-4 text-center">
            <span
              className="
                text-[10px]
                text-gray-400
              "
            >
              تاریخ انتخاب‌شده
            </span>

            <div
              className="
                mt-1
                text-lg
                font-black
                text-black
              "
            >
              {formatJalaliDate(
                dateYear,
                dateMonth,
                dateDay
              )}
            </div>
          </div>

          <div
            className="
              grid
              grid-cols-3
              gap-2
            "
          >
            <WheelPicker
              title="سال"
              values={years}
              selected={dateYear}
              onChange={setDateYear}
              format={(value) =>
                toPersianNumber(value)
              }
            />

            <WheelPicker
              title="ماه"
              values={persianMonths.map(
                (_, index) =>
                  index + 1
              )}
              selected={dateMonth}
              onChange={setDateMonth}
              format={(value) =>
                persianMonths[
                  value - 1
                ]
              }
            />

            <WheelPicker
              title="روز"
              values={days}
              selected={dateDay}
              onChange={setDateDay}
              format={(value) =>
                toPersianNumber(value)
              }
            />
          </div>

          <button
            type="button"
            onClick={confirmDate}
            className="
              mt-4
              w-full
              rounded-xl
              bg-green-600
              py-3
              text-xs
              font-black
              text-white
            "
          >
            انتخاب تاریخ
          </button>
        </BottomSheet>
      )}

      {/* ===============================================
          TIME BOTTOM SHEET
      =============================================== */}

      {picker === "time" && (
        <BottomSheet
          title="انتخاب ساعت"
          onClose={() =>
            setPicker(null)
          }
        >
          <div className="mb-4 text-center">
            <span
              className="
                text-[10px]
                text-gray-400
              "
            >
              ساعت انتخاب‌شده
            </span>

            <div
              dir="ltr"
              className="
                mt-1
                text-2xl
                font-black
                tracking-widest
                text-black
              "
            >
              {formatTime(
                timeHour,
                timeMinute
              )}
            </div>
          </div>

          <div
            className="
              mx-auto
              grid
              max-w-xs
              grid-cols-2
              gap-3
            "
          >
            <WheelPicker
              title="ساعت"
              values={Array.from(
                { length: 24 },
                (_, i) => i
              )}
              selected={timeHour}
              onChange={setTimeHour}
              format={(value) =>
                toPersianNumber(
                  String(value).padStart(
                    2,
                    "0"
                  )
                )
              }
            />

            <WheelPicker
              title="دقیقه"
              values={Array.from(
                { length: 60 },
                (_, i) => i
              )}
              selected={timeMinute}
              onChange={setTimeMinute}
              format={(value) =>
                toPersianNumber(
                  String(value).padStart(
                    2,
                    "0"
                  )
                )
              }
            />
          </div>

          <button
            type="button"
            onClick={confirmTime}
            className="
              mt-4
              w-full
              rounded-xl
              bg-green-600
              py-3
              text-xs
              font-black
              text-white
            "
          >
            انتخاب ساعت
          </button>
        </BottomSheet>
      )}
    </main>
  );
}

/* =========================================================
   SECTION TITLE
========================================================= */

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h2
        className="
          text-sm
          font-black
          text-black
        "
      >
        {title}
      </h2>

      <p
        className="
          mt-0.5
          text-[10px]
          text-gray-400
        "
      >
        {description}
      </p>
    </div>
  );
}

/* =========================================================
   TYPE BUTTON
========================================================= */

function TypeButton({
  active,
  icon,
  title,
  description,
  onClick,
}: {
  active: boolean;
  icon: string;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative
        flex
        min-h-[66px]
        items-center
        gap-3
        rounded-xl
        border
        px-3
        py-3
        text-right
        transition
        ${
          active
            ? "border-green-500 bg-green-50"
            : "border-gray-200 bg-white hover:border-green-200"
        }
      `}
    >
      <div
        className="
          flex
          h-9
          w-9
          shrink-0
          items-center
          justify-center
          rounded-lg
          bg-gray-50
          text-base
        "
      >
        {icon}
      </div>

      <div className="min-w-0">
        <div
          className="
            text-xs
            font-black
            text-black
          "
        >
          {title}
        </div>

        <div
          className="
            mt-0.5
            text-[9px]
            text-gray-400
          "
        >
          {description}
        </div>
      </div>

      {active && (
        <span
          className="
            absolute
            left-2
            top-2
            flex
            h-4
            w-4
            items-center
            justify-center
            rounded-full
            bg-green-600
            text-[8px]
            font-black
            text-white
          "
        >
          ✓
        </span>
      )}
    </button>
  );
}

/* =========================================================
   LAYOUT BUTTON
========================================================= */

function LayoutButton({
  active,
  icon,
  title,
  description,
  onClick,
}: {
  active: boolean;
  icon: string;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative
        flex
        items-center
        gap-3
        rounded-xl
        border
        px-3
        py-3
        text-right
        transition
        ${
          active
            ? "border-green-500 bg-green-50"
            : "border-gray-200 bg-white hover:border-green-200"
        }
      `}
    >
      <div
        className={`
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-lg
          text-xl
          ${
            active
              ? "bg-white text-green-600"
              : "bg-gray-50 text-gray-400"
          }
        `}
      >
        {icon}
      </div>

      <div>
        <div
          className="
            text-xs
            font-black
            text-black
          "
        >
          {title}
        </div>

        <div
          className="
            mt-0.5
            text-[9px]
            text-gray-400
          "
        >
          {description}
        </div>
      </div>

      {active && (
        <span
          className="
            absolute
            left-2
            top-2
            flex
            h-4
            w-4
            items-center
            justify-center
            rounded-full
            bg-green-600
            text-[8px]
            font-black
            text-white
          "
        >
          ✓
        </span>
      )}
    </button>
  );
}

/* =========================================================
   COMPACT INPUT
========================================================= */

function CompactInput({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  dir,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  dir?: "ltr" | "rtl";
}) {
  return (
    <div>
      <label
        className="
          mb-1.5
          block
          text-[11px]
          font-bold
          text-gray-700
        "
      >
        {label}

        {required && (
          <span className="mr-1 text-green-600">
            *
          </span>
        )}
      </label>

      <input
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
        placeholder={placeholder}
        required={required}
        dir={dir}
        className="
          h-10
          w-full
          rounded-xl
          border
          border-gray-200
          bg-gray-50
          px-3
          text-xs
          font-medium
          text-black
          caret-green-600
          outline-none
          transition
          placeholder:text-gray-400
          focus:border-green-400
          focus:bg-white
          focus:ring-4
          focus:ring-green-50
        "
      />
    </div>
  );
}

/* =========================================================
   SELECT BUTTON
========================================================= */

function SelectButton({
  label,
  value,
  placeholder,
  icon,
  onClick,
  dir,
}: {
  label: string;
  value: string;
  placeholder: string;
  icon: string;
  onClick: () => void;
  dir?: "ltr" | "rtl";
}) {
  return (
    <div>
      <label
        className="
          mb-1.5
          block
          text-[11px]
          font-bold
          text-gray-700
        "
      >
        {label}
      </label>

      <button
        type="button"
        onClick={onClick}
        dir={dir}
        className={`
          flex
          h-10
          w-full
          items-center
          justify-between
          rounded-xl
          border
          px-3
          text-xs
          transition
          ${
            value
              ? "border-green-200 bg-green-50 text-black"
              : "border-gray-200 bg-gray-50 text-gray-400"
          }
          hover:border-green-300
          hover:bg-white
        `}
      >
        <span
          className={
            value
              ? "font-black text-black"
              : "font-medium text-gray-400"
          }
        >
          {value || placeholder}
        </span>

        <span
          className={`
            flex
            h-6
            w-6
            items-center
            justify-center
            rounded-lg
            ${
              value
                ? "bg-white text-green-600"
                : "bg-white text-gray-400"
            }
          `}
        >
          {icon}
        </span>
      </button>
    </div>
  );
}

/* =========================================================
   WHEEL PICKER
========================================================= */

function WheelPicker({
  title,
  values,
  selected,
  onChange,
  format,
}: {
  title: string;
  values: number[];
  selected: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
}) {
  const index = values.indexOf(selected);

  const previous =
    values[
      (index - 1 + values.length) %
        values.length
    ];

  const next =
    values[
      (index + 1) %
        values.length
    ];

  return (
    <div>
      <p
        className="
          mb-1.5
          text-center
          text-[9px]
          font-bold
          text-gray-400
        "
      >
        {title}
      </p>

      <div
        className="
          overflow-hidden
          rounded-xl
          border
          border-gray-200
          bg-gray-50
        "
      >
        <button
          type="button"
          onClick={() =>
            onChange(previous)
          }
          className="
            flex
            h-8
            w-full
            items-center
            justify-center
            text-[10px]
            text-gray-300
            transition
            hover:text-gray-500
          "
        >
          {format(previous)}
        </button>

        <div
          className="
            mx-1.5
            flex
            h-10
            items-center
            justify-center
            rounded-lg
            border
            border-green-200
            bg-white
            text-xs
            font-black
            text-black
          "
        >
          {format(selected)}
        </div>

        <button
          type="button"
          onClick={() =>
            onChange(next)
          }
          className="
            flex
            h-8
            w-full
            items-center
            justify-center
            text-[10px]
            text-gray-300
            transition
            hover:text-gray-500
          "
        >
          {format(next)}
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   BOTTOM SHEET
========================================================= */

function BottomSheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const previous =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    return () => {
      document.body.style.overflow =
        previous;
    };
  }, []);

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-end
        justify-center
        bg-black/25
        backdrop-blur-[2px]
      "
      onMouseDown={onClose}
    >
      <div
        onMouseDown={(event) =>
          event.stopPropagation()
        }
        className="
          w-full
          max-w-md
          rounded-t-[1.75rem]
          bg-white
          p-5
          shadow-2xl
          sm:mb-5
          sm:rounded-[1.75rem]
        "
      >
        <div
          className="
            mx-auto
            mb-4
            h-1
            w-8
            rounded-full
            bg-gray-200
            sm:hidden
          "
        />

        <div
          className="
            mb-4
            flex
            items-center
            justify-between
          "
        >
          <h3
            className="
              text-sm
              font-black
              text-black
            "
          >
            {title}
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-full
              bg-gray-100
              text-xs
              text-gray-500
            "
          >
            ×
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

/* =========================================================
   STORED DATE FORMAT
========================================================= */

function formatStoredDate(
  value: string
) {
  try {
    const [
      gy,
      gm,
      gd,
    ] = value
      .split("-")
      .map(Number);

    if (!gy || !gm || !gd) {
      return value;
    }

    const jalali = toJalaali(
      gy,
      gm,
      gd
    );

    return formatJalaliDate(
      jalali.jy,
      jalali.jm,
      jalali.jd
    );
  } catch {
    return value;
  }
}

/* =========================================================
   STORED TIME FORMAT
========================================================= */

function formatStoredTime(
  value: string
) {
  const [
    hour,
    minute,
  ] = value.split(":");

  if (
    hour === undefined ||
    minute === undefined
  ) {
    return value;
  }

  return `${toPersianNumber(
    hour
  )}:${toPersianNumber(
    minute
  )}`;
}

/* =========================================================
   DIVIDER
========================================================= */

function Divider() {
  return (
    <div className="h-px bg-gray-100" />
  );
}

