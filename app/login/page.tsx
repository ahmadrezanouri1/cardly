
"use client";

import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // =====================================================
  // SEND MAGIC LINK
  // =====================================================

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setMessage("");

    const cleanEmail =
      email.trim().toLowerCase();

    if (!cleanEmail) {
      setError(
        "لطفاً ایمیل خود را وارد کنید."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "/api/auth?action=send-otp",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            email: cleanEmail,
          }),
        }
      );

      const result =
        await response.json();

      if (!response.ok) {
        setError(
          result.error ||
            "ارسال لینک ورود ناموفق بود."
        );

        return;
      }

      setMessage(
        "لینک ورود ارسال شد. ایمیل خود را بررسی کنید و روی لینک ورود کلیک کنید."
      );
    } catch (error) {
      console.error(
        "Login error:",
        error
      );

      setError(
        "خطایی رخ داد. لطفاً دوباره تلاش کنید."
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
        flex
        items-center
        justify-center
        px-5
        py-10
      "
    >

      <div className="w-full max-w-md">

        {/* =================================================
            LOGO / HEADER
        ================================================= */}

        <div className="mb-8 text-center">

          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-[1.4rem]
              bg-green-600
              text-2xl
              font-black
              text-white
              shadow-xl
              shadow-green-100
            "
          >
            C
          </div>

          <h1
            className="
              mt-6
              text-3xl
              font-black
              tracking-tight
              text-gray-900
            "
          >
            ورود به{" "}
            <span className="text-green-600">
              Cardly
            </span>
          </h1>

          <p
            className="
              mx-auto
              mt-3
              max-w-sm
              text-sm
              leading-7
              text-gray-500
            "
          >
            برای ورود یا ساخت حساب،
            ایمیل خود را وارد کنید.
          </p>

        </div>


        {/* =================================================
            LOGIN CARD
        ================================================= */}

        <div
          className="
            rounded-[2rem]
            border
            border-gray-100
            bg-white
            p-7
            shadow-[0_20px_60px_rgba(0,0,0,0.06)]
            sm:p-8
          "
        >

          {/* Icon */}

          <div
            className="
              mb-6
              flex
              items-center
              gap-4
              rounded-2xl
              bg-green-50
              p-4
            "
          >

            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-green-100
                text-lg
              "
            >
              ✉
            </div>

            <div>

              <p
                className="
                  text-sm
                  font-bold
                  text-green-800
                "
              >
                ورود سریع و امن
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  leading-5
                  text-green-700/70
                "
              >
                بدون نیاز به رمز عبور
              </p>

            </div>

          </div>


          {/* =================================================
              FORM
          ================================================= */}

          <form
            onSubmit={handleSubmit}
          >

            <div className="mb-5">

              <label
                htmlFor="email"
                className="
                  mb-2
                  block
                  text-sm
                  font-bold
                  text-gray-700
                "
              >
                آدرس ایمیل
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(
                    event.target.value
                  );

                  if (error) {
                    setError("");
                  }

                  if (message) {
                    setMessage("");
                  }
                }}
                placeholder="example@gmail.com"
                dir="ltr"
                autoComplete="email"
                autoFocus
                required
                disabled={loading}
                className="
                  w-full
                  rounded-2xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-4
                  py-4
                  text-left
                  text-sm
                  text-gray-900
                  outline-none
                  transition

                  placeholder:text-gray-400

                  hover:border-gray-300

                  focus:border-green-500
                  focus:bg-white
                  focus:ring-4
                  focus:ring-green-100

                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              />

            </div>


            {/* =================================================
                SUBMIT
            ================================================= */}

            <button
              type="submit"
              disabled={
                loading ||
                !email.trim()
              }
              className="
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-2xl
                bg-green-600
                py-4
                text-sm
                font-black
                text-white
                shadow-lg
                shadow-green-100
                transition-all

                hover:bg-green-700
                hover:shadow-xl
                hover:shadow-green-100

                active:scale-[0.99]

                disabled:cursor-not-allowed
                disabled:opacity-50
                disabled:shadow-none
              "
            >

              {loading ? (
                <>
                  <span
                    className="
                      h-4
                      w-4
                      animate-spin
                      rounded-full
                      border-2
                      border-white/30
                      border-t-white
                    "
                  />

                  در حال ارسال...
                </>
              ) : (
                <>
                  ارسال لینک ورود
                  <span className="text-lg">
                    ←
                  </span>
                </>
              )}

            </button>

          </form>


          {/* =================================================
              SUCCESS
          ================================================= */}

          {message && (
            <div
              className="
                mt-5
                rounded-2xl
                border
                border-green-100
                bg-green-50
                p-5
              "
            >

              <div
                className="
                  flex
                  items-start
                  gap-3
                "
              >

                <div
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-green-100
                    text-green-600
                  "
                >
                  ✓
                </div>

                <div>

                  <p
                    className="
                      text-sm
                      font-bold
                      text-green-800
                    "
                  >
                    لینک ورود ارسال شد
                  </p>

                  <p
                    className="
                      mt-1
                      text-xs
                      leading-6
                      text-green-700/80
                    "
                  >
                    ایمیل خود را بررسی کنید و
                    روی لینک ورود کلیک کنید.
                    پس از تأیید، به صورت
                    خودکار وارد Cardly می‌شوید.
                  </p>

                </div>

              </div>

            </div>
          )}


          {/* =================================================
              ERROR
          ================================================= */}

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
                leading-6
                text-red-600
              "
            >
              {error}
            </div>
          )}

        </div>


        {/* =================================================
            SECURITY NOTE
        ================================================= */}

        <div
          className="
            mt-5
            flex
            items-center
            justify-center
            gap-2
            text-xs
            text-gray-400
          "
        >

          <span>🔒</span>

          <span>
            ورود امن بدون ذخیره رمز عبور
          </span>

        </div>


        {/* =================================================
            FOOTER
        ================================================= */}

        <p
          className="
            mt-5
            text-center
            text-xs
            leading-6
            text-gray-400
          "
        >
          با ورود به Cardly، قوانین و
          شرایط استفاده را می‌پذیرید.
        </p>

      </div>

    </main>
  );
}

