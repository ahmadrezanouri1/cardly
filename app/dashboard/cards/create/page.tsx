
"use client";

import {
  FormEvent,
  ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  toJalaali,
  toGregorian,
  jalaaliMonthLength,
} from "jalaali-js";

type CardType = "invitation" | "postcard";
type PickerType = "date" | "time" | null;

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

function toPersianNumber(
  value: string | number
) {
  return String(value).replace(
    /\d/g,
    (digit) => persianNumbers[+digit]
  );
}

function formatJalaliDate(
  year: number,
  month: number,
  day: number
) {
  return `${toPersianNumber(day)} ${persianMonths[month - 1]} ${toPersianNumber(year)}`;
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

export default function CreateCardPage() {
  const router = useRouter();

  const now = new Date();

  const initialJalali = toJalaali(
    now.getFullYear(),
    now.getMonth() + 1,
    now.getDate()
  );

  const [type, setType] =
    useState<CardType>("invitation");

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [senderName, setSenderName] =
    useState("");

  const [receiverName, setReceiverName] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [eventDate, setEventDate] =
    useState("");

  const [eventTime, setEventTime] =
    useState("");

  const [picker, setPicker] =
    useState<PickerType>(null);

  const [dateYear, setDateYear] =
    useState(initialJalali.jy);

  const [dateMonth, setDateMonth] =
    useState(initialJalali.jm);

  const [dateDay, setDateDay] =
    useState(initialJalali.jd);

  const [timeHour, setTimeHour] =
    useState(now.getHours());

  const [timeMinute, setTimeMinute] =
    useState(now.getMinutes());

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  // =====================================================
  // YEARS
  // =====================================================

  const years = useMemo(() => {
    return Array.from(
      { length: 21 },
      (_, index) =>
        initialJalali.jy - 5 + index
    );
  }, [initialJalali.jy]);

  // =====================================================
  // DAYS
  // =====================================================

  const days = useMemo(() => {
    const length = jalaaliMonthLength(
      dateYear,
      dateMonth
    );

    return Array.from(
      { length },
      (_, index) => index + 1
    );
  }, [dateYear, dateMonth]);

  useEffect(() => {
    const maxDay = jalaaliMonthLength(
      dateYear,
      dateMonth
    );

    if (dateDay > maxDay) {
      setDateDay(maxDay);
    }
  }, [dateYear, dateMonth, dateDay]);

  // =====================================================
  // DATE
  // =====================================================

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

    setEventDate(
      `${gregorian.gy}-${month}-${day}`
    );

    setPicker(null);
  };

  // =====================================================
  // TIME
  // =====================================================

  const confirmTime = () => {
    setEventTime(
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

  // =====================================================
  // CREATE
  // =====================================================

  const handleSubmit = async (
    event: FormEvent
  ) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const authResponse =
        await fetch(
          "/api/auth?action=me",
          {
            cache: "no-store",
          }
        );

      const authResult =
        await authResponse.json();

      if (
        !authResponse.ok ||
        !authResult.user
      ) {
        router.replace("/login");
        return;
      }

      const response =
        await fetch(
          "/api/card",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              user_id:
                authResult.user.id,

              type,

              title:
                title.trim(),

              description:
                description.trim(),

              sender_name:
                senderName.trim(),

              receiver_name:
                receiverName.trim(),

              event_date:
                eventDate || null,

              event_time:
                eventTime || null,

              location:
                location.trim(),

              phone:
                phone.trim(),

              slug:
                `${type}-${Date.now()}`,

              qr_code: null,
            }),
          }
        );

      const result =
        await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "ساخت کارت ناموفق بود."
        );
      }

      if (!result.data?.id) {
        throw new Error(
          "شناسه کارت دریافت نشد."
        );
      }

      router.push(
        `/card/${result.data.id}`
      );

      router.refresh();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "خطایی هنگام ساخت کارت رخ داد."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // UI
  // =====================================================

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
              router.push(
                "/dashboard"
              )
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
            ← داشبورد
          </button>

          <div className="flex items-center justify-between">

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
                CARTLY
              </div>

              <h1
                className="
                  text-2xl
                  font-black
                  tracking-tight
                  text-black
                "
              >
                ساخت کارت
              </h1>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-400
                "
              >
                کارت خود را بسازید.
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


        {/* CARD */}

        <form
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

          {/* TYPE */}

          <section className="p-4 sm:p-5">

            <SectionTitle
              title="نوع کارت"
              description="یک نوع را انتخاب کنید."
            />

            <div
              className="
                mt-4
                grid
                grid-cols-2
                gap-2
              "
            >

              <TypeButton
                active={
                  type === "invitation"
                }
                icon="💌"
                title="دعوت‌نامه"
                description="مراسم و رویداد"
                onClick={() =>
                  setType(
                    "invitation"
                  )
                }
              />

              <TypeButton
                active={
                  type === "postcard"
                }
                icon="📨"
                title="کارت‌پستال"
                description="پیام شخصی"
                onClick={() =>
                  setType(
                    "postcard"
                  )
                }
              />

            </div>

          </section>


          <Divider />


          {/* INFORMATION */}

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
                value={title}
                onChange={setTitle}
                placeholder="مثلاً جشن تولد"
                required
              />

              <CompactInput
                label="فرستنده"
                value={senderName}
                onChange={setSenderName}
                placeholder="نام شما"
              />

              <CompactInput
                label="گیرنده"
                value={receiverName}
                onChange={setReceiverName}
                placeholder="نام گیرنده"
              />

              <CompactInput
                label="شماره تماس"
                value={phone}
                onChange={setPhone}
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
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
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


          {/* EVENT */}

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

              {/* DATE BUTTON */}

              <SelectButton
                label="تاریخ"
                value={
                  eventDate
                    ? formatStoredDate(
                        eventDate
                      )
                    : ""
                }
                placeholder="انتخاب تاریخ"
                icon="▣"
                onClick={() =>
                  setPicker("date")
                }
              />


              {/* TIME BUTTON */}

              <SelectButton
                label="ساعت"
                value={
                  eventTime
                    ? formatStoredTime(
                        eventTime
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
                value={location}
                onChange={setLocation}
                placeholder="مثلاً تهران"
              />

            </div>

          </section>


          {/* ERROR */}

          {error && (
            <div className="px-4 pb-4 sm:px-5">

              <div
                className="
                  rounded-xl
                  bg-red-50
                  px-3
                  py-2.5
                  text-xs
                  font-medium
                  text-red-600
                "
              >
                {error}
              </div>

            </div>
          )}


          {/* FOOTER */}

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
              disabled={loading}
              onClick={() =>
                router.push(
                  "/dashboard"
                )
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
              disabled={loading}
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
                disabled:opacity-50
              "
            >
              {loading
                ? "در حال ساخت..."
                : "ساخت کارت ←"}
            </button>

          </div>

        </form>

      </div>


      {/* ================================================= */}
      {/* DATE SHEET */}
      {/* ================================================= */}

      {picker === "date" && (
        <BottomSheet
          title="انتخاب تاریخ"
          onClose={() =>
            setPicker(null)
          }
        >

          <div
            className="
              mb-4
              text-center
            "
          >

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


      {/* ================================================= */}
      {/* TIME SHEET */}
      {/* ================================================= */}

      {picker === "time" && (
        <BottomSheet
          title="انتخاب ساعت"
          onClose={() =>
            setPicker(null)
          }
        >

          <div
            className="
              mb-4
              text-center
            "
          >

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


// =====================================================
// SECTION TITLE
// =====================================================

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


// =====================================================
// TYPE BUTTON
// =====================================================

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


// =====================================================
// INPUT
// =====================================================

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
        onChange={(e) =>
          onChange(e.target.value)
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


// =====================================================
// SELECT BUTTON
// =====================================================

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


// =====================================================
// WHEEL
// =====================================================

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
  const index =
    values.indexOf(selected);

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
          "
        >
          {format(next)}
        </button>

      </div>

    </div>
  );
}


// =====================================================
// BOTTOM SHEET
// =====================================================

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
    const oldOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    return () => {
      document.body.style.overflow =
        oldOverflow;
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
        onMouseDown={(e) =>
          e.stopPropagation()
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


// =====================================================
// DATE FORMAT
// =====================================================

function formatStoredDate(
  value: string
) {
  try {
    const [gy, gm, gd] =
      value.split("-").map(Number);

    const jalali =
      toJalaali(gy, gm, gd);

    return formatJalaliDate(
      jalali.jy,
      jalali.jm,
      jalali.jd
    );
  } catch {
    return value;
  }
}


// =====================================================
// TIME FORMAT
// =====================================================

function formatStoredTime(
  value: string
) {
  const [hour, minute] =
    value.split(":");

  return `${toPersianNumber(
    hour
  )}:${toPersianNumber(minute)}`;
}


// =====================================================
// DIVIDER
// =====================================================

function Divider() {
  return (
    <div className="h-px bg-gray-100" />
  );
}

