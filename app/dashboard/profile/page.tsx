
"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// =====================================================
// TYPES
// =====================================================

type User = {
  id: string;
  email?: string;
  created_at?: string;
  user_metadata?: {
    full_name?: string;
    name?: string;
    avatar_url?: string;
  };
};

type Card = {
  id: string;
  type: "invitation" | "postcard";
};

// =====================================================
// PROFILE PAGE
// =====================================================

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [cards, setCards] = useState<Card[]>([]);

  const [name, setName] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // =====================================================
  // LOAD PROFILE
  // =====================================================

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError("");

      // -----------------------------------------------
      // Get current user
      // -----------------------------------------------

      const authResponse = await fetch(
        "/api/auth?action=me",
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }
      );

      const authResult = await authResponse.json();

      console.log("AUTH RESULT:", authResult);

      // API شما:
      //
      // {
      //   success: true,
      //   user: {...}
      // }

      if (!authResponse.ok || !authResult.user) {
        router.replace("/login");
        return;
      }

      const currentUser = authResult.user as User;

      setUser(currentUser);

      // -----------------------------------------------
      // User name
      // -----------------------------------------------

      const currentName =
        currentUser.user_metadata?.full_name ||
        currentUser.user_metadata?.name ||
        "";

      setName(currentName);

      // -----------------------------------------------
      // Get user's cards
      // -----------------------------------------------

      const cardsResponse = await fetch(
        `/api/card?user_id=${encodeURIComponent(
          currentUser.id
        )}`,
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }
      );

      const cardsResult = await cardsResponse.json();

      if (cardsResponse.ok) {
        setCards(
          Array.isArray(cardsResult.data)
            ? cardsResult.data
            : []
        );
      }
    } catch (error) {
      console.error(
        "Load profile error:",
        error
      );

      setError(
        "دریافت اطلاعات پروفایل ناموفق بود."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // UPDATE PROFILE
  // =====================================================

  const handleUpdateProfile = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!name.trim()) {
      setError(
        "لطفاً نام و نام خانوادگی خود را وارد کنید."
      );

      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        "/api/auth?action=update-profile",
        {
          method: "POST",

          credentials: "include",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            full_name: name.trim(),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "ذخیره اطلاعات ناموفق بود."
        );
      }

      setMessage(
        "اطلاعات پروفایل با موفقیت ذخیره شد."
      );

      // دوباره اطلاعات کاربر را بگیر
      await loadProfile();
    } catch (error) {
      console.error(
        "Update profile error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "ذخیره اطلاعات ناموفق بود."
      );
    } finally {
      setSaving(false);
    }
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = async () => {
    setLoggingOut(true);
    setError("");

    try {
      const response = await fetch(
        "/api/auth?action=logout",
        {
          method: "POST",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "خروج از حساب ناموفق بود."
        );
      }

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error(
        "Logout error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "خروج از حساب ناموفق بود."
      );

      setLoggingOut(false);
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
          bg-gray-50
          px-5
          py-10
        "
      >
        <div className="mx-auto max-w-5xl">

          <div
            className="
              h-8
              w-40
              animate-pulse
              rounded-xl
              bg-gray-200
            "
          />

          <div
            className="
              mt-8
              h-64
              animate-pulse
              rounded-[2rem]
              bg-gray-200
            "
          />

          <div
            className="
              mt-5
              h-32
              animate-pulse
              rounded-[2rem]
              bg-gray-200
            "
          />

          <div
            className="
              mt-5
              h-96
              animate-pulse
              rounded-[2rem]
              bg-gray-200
            "
          />

        </div>
      </main>
    );
  }

  // =====================================================
  // NO USER
  // =====================================================

  if (!user) {
    return null;
  }

  // =====================================================
  // STATS
  // =====================================================

  const invitationCount = cards.filter(
    (card) =>
      card.type === "invitation"
  ).length;

  const postcardCount = cards.filter(
    (card) =>
      card.type === "postcard"
  ).length;

  const displayName =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    "کاربر Cartly";

  const avatarLetter =
    displayName
      .trim()
      .charAt(0)
      .toUpperCase() || "C";

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-gray-50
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
          z-20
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
            max-w-5xl
            items-center
            justify-between
            px-5
            py-4
          "
        >

          <div>
            <div
              className="
                text-xs
                font-black
                tracking-[0.25em]
                text-green-600
              "
              dir="ltr"
            >
              Cartly
            </div>

            <h1
              className="
                mt-1
                text-xl
                font-black
                text-gray-900
              "
            >
              پروفایل من
            </h1>
          </div>

          <button
            type="button"
            onClick={() =>
              router.push("/dashboard")
            }
            className="
              rounded-xl
              bg-gray-100
              px-4
              py-2.5
              text-sm
              font-bold
              text-gray-600
              transition
              hover:bg-green-50
              hover:text-green-600
            "
          >
            داشبورد
          </button>

        </div>
      </header>

      {/* =================================================
          CONTENT
      ================================================= */}

      <div
        className="
          mx-auto
          max-w-5xl
          px-5
          pt-8
        "
      >

        {/* =================================================
            PROFILE HERO
        ================================================= */}

        <section
          className="
            relative
            overflow-hidden
            rounded-[2rem]
            bg-green-600
            p-7
            text-white
            shadow-xl
            shadow-green-100
          "
        >

          {/* Decorative circles */}

          <div
            className="
              absolute
              -right-20
              -top-20
              h-60
              w-60
              rounded-full
              bg-white/10
            "
          />

          <div
            className="
              absolute
              -bottom-32
              left-20
              h-72
              w-72
              rounded-full
              bg-white/5
            "
          />

          <div
            className="
              relative
              flex
              flex-col
              gap-6
              sm:flex-row
              sm:items-center
            "
          >

            {/* Avatar */}

            <div
              className="
                flex
                h-24
                w-24
                shrink-0
                items-center
                justify-center
                rounded-[2rem]
                bg-white
                text-3xl
                font-black
                text-green-600
                shadow-xl
              "
            >
              {avatarLetter}
            </div>

            {/* User information */}

            <div className="min-w-0">

              <p
                className="
                  text-sm
                  text-white/70
                "
              >
                حساب کاربری Cartly
              </p>

              <h2
                className="
                  mt-1
                  text-2xl
                  font-black
                "
              >
                {displayName}
              </h2>

              <p
                dir="ltr"
                className="
                  mt-2
                  break-all
                  text-sm
                  text-white/80
                "
              >
                {user.email || "—"}
              </p>

            </div>

          </div>
        </section>

        {/* =================================================
            STATS
        ================================================= */}

        <section
          className="
            mt-5
            grid
            grid-cols-3
            gap-3
          "
        >

          <Stat
            title="کل کارت‌ها"
            value={cards.length}
            icon="▣"
          />

          <Stat
            title="دعوت‌نامه"
            value={invitationCount}
            icon="💌"
          />

          <Stat
            title="پستال"
            value={postcardCount}
            icon="📨"
          />

        </section>

        {/* =================================================
            MESSAGES
        ================================================= */}

        {message && (
          <div
            className="
              mt-5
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
            {message}
          </div>
        )}

        {error && (
          <div
            className="
              mt-5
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

        {/* =================================================
            PROFILE SETTINGS
        ================================================= */}

        <section
          className="
            mt-6
            rounded-[2rem]
            border
            border-gray-100
            bg-white
            p-6
            shadow-sm
            sm:p-8
          "
        >

          <div className="mb-7">

            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-green-50
                text-xl
              "
            >
              👤
            </div>

            <h2
              className="
                mt-4
                text-xl
                font-black
                text-gray-900
              "
            >
              اطلاعات پروفایل
            </h2>

            <p
              className="
                mt-2
                text-sm
                leading-6
                text-gray-400
              "
            >
              اطلاعات شخصی خود را مدیریت کنید.
            </p>

          </div>

          <form
            onSubmit={
              handleUpdateProfile
            }
            className="space-y-5"
          >

            {/* Name */}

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
                نام و نام خانوادگی
              </label>

              <input
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="مثلاً احمدرضا نوری"
                autoComplete="name"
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

            {/* Email */}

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
                ایمیل
              </label>

              <input
                type="email"
                value={user.email || ""}
                disabled
                dir="ltr"
                className="
                  w-full
                  cursor-not-allowed
                  rounded-2xl
                  border
                  border-gray-200
                  bg-gray-100
                  px-4
                  py-3.5
                  text-left
                  text-sm
                  text-gray-500
                "
              />

              <p
                className="
                  mt-2
                  text-xs
                  text-gray-400
                "
              >
                ایمیل حساب شما قابل تغییر نیست.
              </p>

            </div>

            {/* Save */}

            <button
              type="submit"
              disabled={saving}
              className="
                w-full
                rounded-2xl
                bg-green-600
                py-3.5
                text-sm
                font-black
                text-white
                shadow-lg
                shadow-green-100
                transition

                hover:bg-green-700
                hover:shadow-green-200

                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {saving
                ? "در حال ذخیره..."
                : "ذخیره تغییرات"}
            </button>

          </form>
        </section>

        {/* =================================================
            ACCOUNT INFORMATION
        ================================================= */}

        <section
          className="
            mt-6
            rounded-[2rem]
            border
            border-gray-100
            bg-white
            p-6
            shadow-sm
            sm:p-8
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-gray-100
                text-lg
              "
            >
              ⚙️
            </div>

            <div>

              <h2
                className="
                  text-xl
                  font-black
                  text-gray-900
                "
              >
                اطلاعات حساب
              </h2>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-400
                "
              >
                اطلاعات سیستم حساب کاربری
              </p>

            </div>

          </div>

          <div
            className="
              mt-6
              divide-y
              divide-gray-100
            "
          >

            <InfoRow
              label="شناسه کاربر"
              value={user.id}
              ltr
            />

            <InfoRow
              label="ایمیل"
              value={user.email || "—"}
              ltr
            />

            <InfoRow
              label="تاریخ عضویت"
              value={formatDate(
                user.created_at
              )}
            />

            <InfoRow
              label="وضعیت حساب"
              value="فعال"
              green
            />

          </div>

        </section>

        {/* =================================================
            LOGOUT
        ================================================= */}

        <section
          className="
            mt-6
            rounded-[2rem]
            border
            border-red-100
            bg-red-50
            p-6
          "
        >

          <div
            className="
              flex
              flex-col
              gap-5
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >

            <div>

              <h2
                className="
                  font-black
                  text-red-700
                "
              >
                خروج از حساب
              </h2>

              <p
                className="
                  mt-1
                  text-sm
                  text-red-500/70
                "
              >
                از حساب Cartly خود خارج شوید.
              </p>

            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="
                rounded-xl
                bg-red-600
                px-6
                py-3
                text-sm
                font-bold
                text-white
                transition

                hover:bg-red-700

                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {loggingOut
                ? "در حال خروج..."
                : "خروج از حساب"}
            </button>

          </div>

        </section>

      </div>
    </main>
  );
}

// =====================================================
// STAT COMPONENT
// =====================================================

function Stat({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: string;
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-gray-100
        bg-white
        p-4
        shadow-sm
      "
    >

      <div
        className="
          flex
          items-center
          justify-between
        "
      >

        <span
          className="
            text-xs
            font-medium
            text-gray-400
          "
        >
          {title}
        </span>

        <span className="text-lg">
          {icon}
        </span>

      </div>

      <p
        className="
          mt-3
          text-2xl
          font-black
          text-gray-900
        "
      >
        {value}
      </p>

    </div>
  );
}

// =====================================================
// INFO ROW
// =====================================================

function InfoRow({
  label,
  value,
  ltr = false,
  green = false,
}: {
  label: string;
  value: string;
  ltr?: boolean;
  green?: boolean;
}) {
  return (
    <div
      className="
        flex
        flex-col
        gap-2
        py-4
        sm:flex-row
        sm:items-center
        sm:justify-between
      "
    >

      <span
        className="
          text-sm
          text-gray-400
        "
      >
        {label}
      </span>

      <span
        dir={ltr ? "ltr" : undefined}
        className={`
          max-w-full
          truncate
          text-sm
          font-bold
          ${
            green
              ? "text-green-600"
              : "text-gray-700"
          }
        `}
      >
        {value}
      </span>

    </div>
  );
}

// =====================================================
// DATE FORMAT
// =====================================================

function formatDate(date?: string) {
  if (!date) {
    return "—";
  }

  try {
    return new Date(date).toLocaleDateString(
      "fa-IR",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );
  } catch {
    return "—";
  }
}

