"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type CardType = "invitation" | "postcard";

export default function CreateCardPage() {
  const router = useRouter();

  const [type, setType] = useState<CardType>("invitation");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [senderName, setSenderName] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState("");
  const [background, setBackground] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [slug, setSlug] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =====================================================
  // CREATE CARD
  // =====================================================

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      // -----------------------------------------------
      // Get current user
      // -----------------------------------------------

      const authResponse = await fetch(
        "/api/auth?action=me",
        {
          cache: "no-store",
        }
      );

      const authResult = await authResponse.json();

      if (!authResponse.ok || !authResult.user) {
        router.replace("/login");
        return;
      }

      const user = authResult.user;

      // -----------------------------------------------
      // Create card
      // -----------------------------------------------

      const response = await fetch("/api/card", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          user_id: user.id,

          type,

          title: title.trim(),
          description: description.trim(),

          sender_name: senderName.trim(),
          receiver_name: receiverName.trim(),

          message: message.trim(),

          image: image.trim(),
          background: background.trim(),

          event_date: eventDate || null,
          event_time: eventTime || null,

          location: location.trim(),
          phone: phone.trim(),

          slug:
            slug.trim() ||
            `${type}-${Date.now()}`,

          qr_code: null,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "ساخت کارت ناموفق بود."
        );
      }

      // -----------------------------------------------
      // Redirect to created card
      // -----------------------------------------------

      const createdCard = result.data;

      if (!createdCard?.id) {
        throw new Error(
          "کارت ساخته شد اما شناسه کارت دریافت نشد."
        );
      }

      router.push(`/card/${createdCard.id}`);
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
        bg-[#f7faf8]
        px-5
        py-8
      "
    >
      <div className="mx-auto max-w-4xl">

        {/* Header */}

        <div className="mb-8">

          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="
              mb-5
              text-sm
              font-bold
              text-gray-400
              transition
              hover:text-green-600
            "
          >
            ← بازگشت به داشبورد
          </button>

          <div>

            <p
              className="
                text-xs
                font-black
                tracking-[0.25em]
                text-green-600
              "
            >
              CARDLY
            </p>

            <h1
              className="
                mt-2
                text-3xl
                font-black
                text-gray-900
              "
            >
              ساخت کارت جدید
            </h1>

            <p
              className="
                mt-2
                text-sm
                text-gray-500
              "
            >
              کارت دعوت یا کارت‌پستال خود را بسازید.
            </p>

          </div>

        </div>


        {/* Card */}

        <form
          onSubmit={handleSubmit}
          className="
            overflow-hidden
            rounded-[2rem]
            border
            border-gray-100
            bg-white
            shadow-sm
          "
        >

          {/* Type */}

          <section className="border-b border-gray-100 p-6 sm:p-8">

            <h2
              className="
                text-lg
                font-black
                text-gray-900
              "
            >
              نوع کارت
            </h2>

            <div
              className="
                mt-5
                grid
                grid-cols-2
                gap-3
              "
            >

              <button
                type="button"
                onClick={() => setType("invitation")}
                className={`
                  rounded-2xl
                  border
                  p-5
                  text-right
                  transition
                  ${
                    type === "invitation"
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 bg-white hover:border-green-200"
                  }
                `}
              >

                <div className="text-2xl">
                  💌
                </div>

                <div
                  className="
                    mt-3
                    font-black
                    text-gray-900
                  "
                >
                  دعوت‌نامه
                </div>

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
                onClick={() => setType("postcard")}
                className={`
                  rounded-2xl
                  border
                  p-5
                  text-right
                  transition
                  ${
                    type === "postcard"
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 bg-white hover:border-green-200"
                  }
                `}
              >

                <div className="text-2xl">
                  📨
                </div>

                <div
                  className="
                    mt-3
                    font-black
                    text-gray-900
                  "
                >
                  کارت‌پستال
                </div>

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


          {/* Basic information */}

          <section className="border-b border-gray-100 p-6 sm:p-8">

            <h2 className="text-lg font-black text-gray-900">
              اطلاعات کارت
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">

              <Input
                label="عنوان"
                value={title}
                onChange={setTitle}
                placeholder="مثلاً جشن تولد من"
                required
              />

              <Input
                label="نام فرستنده"
                value={senderName}
                onChange={setSenderName}
                placeholder="نام شما"
              />

              <Input
                label="نام گیرنده"
                value={receiverName}
                onChange={setReceiverName}
                placeholder="نام گیرنده"
              />

              <Input
                label="شماره تماس"
                value={phone}
                onChange={setPhone}
                placeholder="0912..."
                dir="ltr"
              />

            </div>

            <div className="mt-5">

              <label className="mb-2 block text-sm font-bold text-gray-700">
                توضیحات
              </label>

              <textarea
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                rows={3}
                placeholder="توضیحات کوتاه درباره کارت..."
                className="
                  w-full
                  resize-none
                  rounded-2xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-4
                  py-3.5
                  text-sm
                  outline-none
                  transition
                  focus:border-green-400
                  focus:bg-white
                  focus:ring-4
                  focus:ring-green-50
                "
              />

            </div>

          </section>


          {/* Message */}

          <section className="border-b border-gray-100 p-6 sm:p-8">

            <h2 className="text-lg font-black text-gray-900">
              پیام
            </h2>

            <textarea
              value={message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
              rows={6}
              placeholder="پیام خود را اینجا بنویسید..."
              className="
                mt-5
                w-full
                resize-none
                rounded-2xl
                border
                border-gray-200
                bg-gray-50
                px-4
                py-4
                text-sm
                leading-7
                outline-none
                transition
                focus:border-green-400
                focus:bg-white
                focus:ring-4
                focus:ring-green-50
              "
            />

          </section>


          {/* Event */}

          <section className="border-b border-gray-100 p-6 sm:p-8">

            <h2 className="text-lg font-black text-gray-900">
              اطلاعات رویداد
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-3">

              <Input
                label="تاریخ"
                type="date"
                value={eventDate}
                onChange={setEventDate}
                dir="ltr"
              />

              <Input
                label="ساعت"
                type="time"
                value={eventTime}
                onChange={setEventTime}
                dir="ltr"
              />

              <Input
                label="مکان"
                value={location}
                onChange={setLocation}
                placeholder="مثلاً تهران"
              />

            </div>

          </section>


          {/* Design */}

          <section className="border-b border-gray-100 p-6 sm:p-8">

            <h2 className="text-lg font-black text-gray-900">
              طراحی کارت
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">

              <Input
                label="آدرس تصویر"
                value={image}
                onChange={setImage}
                placeholder="https://..."
                dir="ltr"
              />

              <Input
                label="پس‌زمینه"
                value={background}
                onChange={setBackground}
                placeholder="#ffffff یا URL"
                dir="ltr"
              />

            </div>

          </section>


          {/* Slug */}

          <section className="p-6 sm:p-8">

            <Input
              label="Slug"
              value={slug}
              onChange={setSlug}
              placeholder="my-birthday"
              dir="ltr"
            />

            <p
              className="
                mt-2
                text-xs
                text-gray-400
              "
            >
              اگر خالی باشد، Cardly به صورت خودکار یک
              شناسه ایجاد می‌کند.
            </p>

          </section>


          {/* Error */}

          {error && (
            <div
              className="
                mx-6
                mb-6
                rounded-2xl
                border
                border-red-100
                bg-red-50
                p-4
                text-center
                text-sm
                text-red-600
                sm:mx-8
              "
            >
              {error}
            </div>
          )}


          {/* Submit */}

          <div
            className="
              flex
              flex-col-reverse
              gap-3
              border-t
              border-gray-100
              bg-gray-50
              p-6
              sm:flex-row
              sm:justify-end
              sm:p-8
            "
          >

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="
                rounded-2xl
                border
                border-gray-200
                bg-white
                px-7
                py-3.5
                text-sm
                font-bold
                text-gray-600
                transition
                hover:border-gray-300
              "
            >
              انصراف
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                rounded-2xl
                bg-green-600
                px-8
                py-3.5
                text-sm
                font-black
                text-white
                shadow-lg
                shadow-green-100
                transition
                hover:bg-green-700
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {loading
                ? "در حال ساخت..."
                : "ساخت کارت"}
            </button>

          </div>

        </form>

      </div>
    </main>
  );
}


// =====================================================
// INPUT
// =====================================================

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  dir,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  dir?: "ltr" | "rtl";
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-bold text-gray-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        placeholder={placeholder}
        required={required}
        dir={dir}
        className="
          w-full
          rounded-2xl
          border
          border-gray-200
          bg-gray-50
          px-4
          py-3.5
          text-sm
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