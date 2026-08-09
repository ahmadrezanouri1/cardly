
"use client";

import {
  FormEvent,
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

type CardType =
  | "invitation"
  | "postcard";

type Card = {
  id: string;
  user_id: string;

  type: CardType;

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

 
  qr_code: string | null;
};

type FormData = {
  type: CardType;

  title: string;
  description: string;

  sender_name: string;
  receiver_name: string;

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

export default function EditCardPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id as string;

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [form, setForm] =
    useState<FormData>({
      type: "invitation",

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

  // =====================================================
  // GET CARD
  // =====================================================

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

        const result =
          await response.json();

        if (!response.ok) {
          throw new Error(
            result.error ||
              "دریافت کارت ناموفق بود."
          );
        }

        const card: Card =
          Array.isArray(result.data)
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
  // UPDATE FORM
  // =====================================================

  const updateField = (
    field: keyof FormData,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // =====================================================
  // SAVE
  // =====================================================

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
      }, 800);
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "خطایی رخ داد."
      );
    } finally {
      setSaving(false);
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
          min-h-screen
          bg-[#f7faf8]
          p-6
        "
      >
        <div
          className="
            mx-auto
            flex
            min-h-[70vh]
            max-w-5xl
            items-center
            justify-center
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
                mt-4
                text-sm
                text-gray-500
              "
            >
              در حال دریافت اطلاعات کارت...
            </p>

          </div>
        </div>
      </main>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error && !form.title) {
    return (
      <main
        dir="rtl"
        className="
          min-h-screen
          bg-[#f7faf8]
          p-6
        "
      >
        <div
          className="
            mx-auto
            max-w-lg
            rounded-3xl
            bg-white
            p-8
            text-center
            shadow-xl
          "
        >

          <div className="text-5xl">
            ⚠️
          </div>

          <h1
            className="
              mt-5
              text-2xl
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
              text-red-500
            "
          >
            {error}
          </p>

          <button
            onClick={() =>
              router.back()
            }
            className="
              mt-6
              rounded-xl
              bg-green-600
              px-6
              py-3
              text-sm
              font-bold
              text-white
            "
          >
            بازگشت
          </button>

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
        min-h-screen
        bg-[#f7faf8]
        pb-16
      "
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <header
        className="
          sticky
          top-0
          z-30
          border-b
          border-gray-100
          bg-white/90
          backdrop-blur-xl
        "
      >

        <div
          className="
            mx-auto
            flex
            max-w-6xl
            items-center
            justify-between
            px-5
            py-4
          "
        >

          <div>

            <button
              type="button"
              onClick={() =>
                router.back()
              }
              className="
                mb-2
                text-sm
                text-gray-400
                transition
                hover:text-green-600
              "
            >
              ← بازگشت
            </button>

            <h1
              className="
                text-xl
                font-black
                text-gray-900
              "
            >
              ویرایش کارت
            </h1>

          </div>


          <div
            className="
              hidden
              items-center
              gap-3
              sm:flex
            "
          >

            <button
              type="button"
              onClick={() =>
                router.push(
                  `/card/${id}`
                )
              }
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
                transition
                hover:border-green-300
                hover:text-green-600
              "
            >
              مشاهده کارت
            </button>

            <button
              type="submit"
              form="edit-card-form"
              disabled={saving}
              className="
                rounded-xl
                bg-green-600
                px-5
                py-2.5
                text-sm
                font-bold
                text-white
                shadow-lg
                shadow-green-100
                transition
                hover:bg-green-700
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {saving
                ? "در حال ذخیره..."
                : "ذخیره تغییرات"}
            </button>

          </div>

        </div>

      </header>


      {/* =================================================
          CONTENT
      ================================================= */}

      <div
        className="
          mx-auto
          grid
          max-w-6xl
          grid-cols-1
          gap-6
          px-5
          pt-7
          lg:grid-cols-[1fr_360px]
        "
      >

        {/* =================================================
            FORM
        ================================================= */}

        <form
          id="edit-card-form"
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* =================================================
              TYPE
          ================================================= */}

          <section
            className="
              rounded-3xl
              border
              border-gray-100
              bg-white
              p-6
              shadow-sm
            "
          >

            <div className="mb-5">

              <h2
                className="
                  text-lg
                  font-black
                  text-gray-900
                "
              >
                نوع کارت
              </h2>

              <p
                className="
                  mt-1
                  text-sm
                  text-gray-400
                "
              >
                نوع کارت خود را انتخاب کنید.
              </p>

            </div>


            <div
              className="
                grid
                grid-cols-2
                gap-3
              "
            >

              <button
                type="button"
                onClick={() =>
                  updateField(
                    "type",
                    "invitation"
                  )
                }
                className={`
                  rounded-2xl
                  border
                  p-5
                  text-right
                  transition
                  ${
                    form.type ===
                    "invitation"
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 bg-white hover:border-green-200"
                  }
                `}
              >

                <div className="text-3xl">
                  💌
                </div>

                <p
                  className="
                    mt-3
                    font-bold
                    text-gray-900
                  "
                >
                  دعوت‌نامه
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-gray-400
                  "
                >
                  مناسب مراسم و رویدادها
                </p>

              </button>


              <button
                type="button"
                onClick={() =>
                  updateField(
                    "type",
                    "postcard"
                  )
                }
                className={`
                  rounded-2xl
                  border
                  p-5
                  text-right
                  transition
                  ${
                    form.type ===
                    "postcard"
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 bg-white hover:border-green-200"
                  }
                `}
              >

                <div className="text-3xl">
                  📨
                </div>

                <p
                  className="
                    mt-3
                    font-bold
                    text-gray-900
                  "
                >
                  کارت‌پستال
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-gray-400
                  "
                >
                  مناسب پیام‌های شخصی
                </p>

              </button>

            </div>

          </section>


          {/* =================================================
              BASIC INFO
          ================================================= */}

          <section
            className="
              rounded-3xl
              border
              border-gray-100
              bg-white
              p-6
              shadow-sm
            "
          >

            <div className="mb-6">

              <h2
                className="
                  text-lg
                  font-black
                  text-gray-900
                "
              >
                اطلاعات اصلی
              </h2>

            </div>


            <div className="space-y-5">

              {/* Title */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    text-sm
                    font-bold
                    text-gray-700
                  "
                >
                  عنوان کارت
                </label>

                <input
                  value={form.title}
                  onChange={(event) =>
                    updateField(
                      "title",
                      event.target.value
                    )
                  }
                  placeholder="مثلاً تولدت مبارک"
                  required
                  className="
                    w-full
                    rounded-xl
                    border
                    border-gray-200
                    px-4
                    py-3
                    outline-none
                    transition
                    focus:border-green-500
                    focus:ring-4
                    focus:ring-green-50
                  "
                />

              </div>


              {/* Description */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    text-sm
                    font-bold
                    text-gray-700
                  "
                >
                  توضیحات
                </label>

                <textarea
                  value={form.description}
                  onChange={(event) =>
                    updateField(
                      "description",
                      event.target.value
                    )
                  }
                  placeholder="توضیح کوتاهی درباره کارت..."
                  rows={3}
                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border
                    border-gray-200
                    px-4
                    py-3
                    outline-none
                    transition
                    focus:border-green-500
                    focus:ring-4
                    focus:ring-green-50
                  "
                />

              </div>


              {/* Names */}

              <div
                className="
                  grid
                  grid-cols-1
                  gap-4
                  sm:grid-cols-2
                "
              >

                <div>

                  <label
                    className="
                      mb-2
                      block
                      text-sm
                      font-bold
                      text-gray-700
                    "
                  >
                    نام فرستنده
                  </label>

                  <input
                    value={form.sender_name}
                    onChange={(event) =>
                      updateField(
                        "sender_name",
                        event.target.value
                      )
                    }
                    placeholder="نام شما"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-gray-200
                      px-4
                      py-3
                      outline-none
                      transition
                      focus:border-green-500
                      focus:ring-4
                      focus:ring-green-50
                    "
                  />

                </div>


                <div>

                  <label
                    className="
                      mb-2
                      block
                      text-sm
                      font-bold
                      text-gray-700
                    "
                  >
                    نام گیرنده
                  </label>

                  <input
                    value={form.receiver_name}
                    onChange={(event) =>
                      updateField(
                        "receiver_name",
                        event.target.value
                      )
                    }
                    placeholder="نام گیرنده"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-gray-200
                      px-4
                      py-3
                      outline-none
                      transition
                      focus:border-green-500
                      focus:ring-4
                      focus:ring-green-50
                    "
                  />

                </div>

              </div>


              {/* Message */}

              <div>

                <label
                  className="
                    mb-2
                    block
                    text-sm
                    font-bold
                    text-gray-700
                  "
                >
                  متن کارت
                </label>

                <textarea
                  value={form.message}
                  onChange={(event) =>
                    updateField(
                      "message",
                      event.target.value
                    )
                  }
                  placeholder="پیام خود را اینجا بنویسید..."
                  rows={7}
                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border
                    border-gray-200
                    px-4
                    py-3
                    leading-7
                    outline-none
                    transition
                    focus:border-green-500
                    focus:ring-4
                    focus:ring-green-50
                  "
                />

              </div>

            </div>

          </section>


          {/* =================================================
              INVITATION INFO
          ================================================= */}

          {form.type ===
            "invitation" && (

            <section
              className="
                rounded-3xl
                border
                border-gray-100
                bg-white
                p-6
                shadow-sm
              "
            >

              <div className="mb-6">

                <h2
                  className="
                    text-lg
                    font-black
                    text-gray-900
                  "
                >
                  اطلاعات مراسم
                </h2>

              </div>


              <div className="space-y-5">

                <div
                  className="
                    grid
                    grid-cols-1
                    gap-4
                    sm:grid-cols-2
                  "
                >

                  <div>

                    <label
                      className="
                        mb-2
                        block
                        text-sm
                        font-bold
                        text-gray-700
                      "
                    >
                      تاریخ
                    </label>

                    <input
                      type="date"
                      value={
                        form.event_date
                      }
                      onChange={(event) =>
                        updateField(
                          "event_date",
                          event.target.value
                        )
                      }
                      className="
                        w-full
                        rounded-xl
                        border
                        border-gray-200
                        px-4
                        py-3
                        outline-none
                        focus:border-green-500
                      "
                    />

                  </div>


                  <div>

                    <label
                      className="
                        mb-2
                        block
                        text-sm
                        font-bold
                        text-gray-700
                      "
                    >
                      ساعت
                    </label>

                    <input
                      type="time"
                      value={
                        form.event_time
                      }
                      onChange={(event) =>
                        updateField(
                          "event_time",
                          event.target.value
                        )
                      }
                      className="
                        w-full
                        rounded-xl
                        border
                        border-gray-200
                        px-4
                        py-3
                        outline-none
                        focus:border-green-500
                      "
                    />

                  </div>

                </div>


                <div>

                  <label
                    className="
                      mb-2
                      block
                      text-sm
                      font-bold
                      text-gray-700
                    "
                  >
                    مکان
                  </label>

                  <input
                    value={form.location}
                    onChange={(event) =>
                      updateField(
                        "location",
                        event.target.value
                      )
                    }
                    placeholder="آدرس یا محل برگزاری"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-gray-200
                      px-4
                      py-3
                      outline-none
                      focus:border-green-500
                    "
                  />

                </div>


                <div>

                  <label
                    className="
                      mb-2
                      block
                      text-sm
                      font-bold
                      text-gray-700
                    "
                  >
                    شماره تماس
                  </label>

                  <input
                    value={form.phone}
                    onChange={(event) =>
                      updateField(
                        "phone",
                        event.target.value
                      )
                    }
                    placeholder="0912..."
                    dir="ltr"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-gray-200
                      px-4
                      py-3
                      outline-none
                      focus:border-green-500
                    "
                  />

                </div>

              </div>

            </section>
          )}


          {/* =================================================
              DESIGN
          ================================================= */}

          <section
            className="
              rounded-3xl
              border
              border-gray-100
              bg-white
              p-6
              shadow-sm
            "
          >

            <div className="mb-6">

              <h2
                className="
                  text-lg
                  font-black
                  text-gray-900
                "
              >
                ظاهر کارت
              </h2>

            </div>


            <div className="space-y-5">

              <div>

                <label
                  className="
                    mb-2
                    block
                    text-sm
                    font-bold
                    text-gray-700
                  "
                >
                  تصویر
                </label>

                <input
                  value={form.image}
                  onChange={(event) =>
                    updateField(
                      "image",
                      event.target.value
                    )
                  }
                  placeholder="https://..."
                  dir="ltr"
                  className="
                    w-full
                    rounded-xl
                    border
                    border-gray-200
                    px-4
                    py-3
                    outline-none
                    focus:border-green-500
                  "
                />

              </div>


              <div>

                <label
                  className="
                    mb-2
                    block
                    text-sm
                    font-bold
                    text-gray-700
                  "
                >
                  رنگ پس‌زمینه
                </label>

                <div
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >

                  <input
                    type="color"
                    value={
                      form.background ||
                      "#166534"
                    }
                    onChange={(event) =>
                      updateField(
                        "background",
                        event.target.value
                      )
                    }
                    className="
                      h-12
                      w-16
                      cursor-pointer
                      rounded-xl
                      border
                      border-gray-200
                      bg-white
                      p-1
                    "
                  />

                  <input
                    value={form.background}
                    onChange={(event) =>
                      updateField(
                        "background",
                        event.target.value
                      )
                    }
                    dir="ltr"
                    className="
                      flex-1
                      rounded-xl
                      border
                      border-gray-200
                      px-4
                      py-3
                      outline-none
                      focus:border-green-500
                    "
                  />

                </div>

              </div>

            </div>

          </section>


          {/* =================================================
              LINK
          ================================================= */}

          <section
            className="
              rounded-3xl
              border
              border-gray-100
              bg-white
              p-6
              shadow-sm
            "
          >

            <div className="mb-6">

              <h2
                className="
                  text-lg
                  font-black
                  text-gray-900
                "
              >
                لینک کارت
              </h2>

              <p
                className="
                  mt-1
                  text-sm
                  text-gray-400
                "
              >
                این اطلاعات برای لینک عمومی کارت استفاده می‌شود.
              </p>

            </div>


          

          </section>


          {/* =================================================
              MOBILE SAVE
          ================================================= */}

          <button
            type="submit"
            disabled={saving}
            className="
              w-full
              rounded-2xl
              bg-green-600
              py-4
              text-sm
              font-black
              text-white
              shadow-xl
              shadow-green-100
              transition
              hover:bg-green-700
              disabled:cursor-not-allowed
              disabled:opacity-50
              sm:hidden
            "
          >
            {saving
              ? "در حال ذخیره..."
              : "ذخیره تغییرات"}
          </button>


          {/* =================================================
              MESSAGES
          ================================================= */}

          {success && (
            <div
              className="
                rounded-2xl
                border
                border-green-100
                bg-green-50
                p-4
                text-center
                text-sm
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
                rounded-2xl
                border
                border-red-100
                bg-red-50
                p-4
                text-center
                text-sm
                font-medium
                text-red-600
              "
            >
              {error}
            </div>
          )}

        </form>


        {/* =================================================
            LIVE PREVIEW
        ================================================= */}

        <aside
          className="
            hidden
            lg:block
          "
        >

          <div
            className="
              sticky
              top-24
            "
          >

            <div
              className="
                mb-3
                flex
                items-center
                justify-between
              "
            >

              <h2
                className="
                  text-sm
                  font-black
                  text-gray-900
                "
              >
                پیش‌نمایش
              </h2>

              <span
                className="
                  rounded-full
                  bg-green-50
                  px-3
                  py-1
                  text-xs
                  font-medium
                  text-green-600
                "
              >
                Live
              </span>

            </div>


            <div
              className="
                overflow-hidden
                rounded-[2rem]
                border
                border-gray-100
                bg-white
                shadow-xl
              "
            >

              <div
                className="
                  relative
                  min-h-[520px]
                  overflow-hidden
                  px-6
                  py-10
                  text-center
                  text-white
                "
                style={{
                  background:
                    form.image
                      ? undefined
                      : form.background ||
                        "#166534",

                  backgroundImage:
                    form.image
                      ? `
                        linear-gradient(
                          rgba(0,0,0,.25),
                          rgba(0,0,0,.55)
                        ),
                        url(${form.image})
                      `
                      : undefined,

                  backgroundSize:
                    "cover",

                  backgroundPosition:
                    "center",
                }}
              >

                <div
                  className="
                    flex
                    min-h-[450px]
                    flex-col
                  "
                >

                  <div>

                    <div
                      className="
                        mx-auto
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        bg-white/10
                        text-2xl
                        backdrop-blur
                      "
                    >
                      {form.type ===
                      "invitation"
                        ? "💌"
                        : "📨"}
                    </div>

                    <p
                      className="
                        mt-4
                        text-[9px]
                        tracking-[0.3em]
                        text-white/60
                      "
                    >
                      {form.type ===
                      "invitation"
                        ? "INVITATION"
                        : "POSTCARD"}
                    </p>

                  </div>


                  <div className="mt-8">

                    <h3
                      className="
                        break-words
                        text-3xl
                        font-black
                        leading-tight
                      "
                    >
                      {form.title ||
                        "عنوان کارت"}
                    </h3>

                    {form.receiver_name && (
                      <p
                        className="
                          mt-4
                          text-xs
                          text-white/70
                        "
                      >
                        برای{" "}
                        <b>
                          {form.receiver_name}
                        </b>
                      </p>
                    )}

                  </div>


                  {form.message && (
                    <div
                      className="
                        mt-7
                        rounded-2xl
                        bg-white/10
                        p-4
                        backdrop-blur
                      "
                    >

                      <p
                        className="
                          whitespace-pre-wrap
                          text-xs
                          leading-7
                          text-white/90
                        "
                      >
                        {form.message}
                      </p>

                    </div>
                  )}


                  {form.type ===
                    "invitation" &&
                    (
                      form.event_date ||
                      form.event_time ||
                      form.location
                    ) && (

                    <div
                      className="
                        mt-5
                        space-y-2
                        rounded-2xl
                        bg-black/10
                        p-4
                        text-xs
                      "
                    >

                      {form.event_date && (
                        <div>
                          📅{" "}
                          {form.event_date}
                        </div>
                      )}

                      {form.event_time && (
                        <div>
                          🕐{" "}
                          {form.event_time}
                        </div>
                      )}

                      {form.location && (
                        <div>
                          📍{" "}
                          {form.location}
                        </div>
                      )}

                    </div>
                  )}


                  {form.sender_name && (
                    <div
                      className="
                        mt-auto
                        pt-8
                      "
                    >

                      <p
                        className="
                          text-[10px]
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
                        {form.sender_name}
                      </p>

                    </div>
                  )}

                </div>

              </div>

            </div>

          </div>

        </aside>

      </div>

    </main>
  );
}

