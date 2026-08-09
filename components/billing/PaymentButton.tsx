"use client";

import { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";

interface Props {
  plan: string;
}

export default function PaymentButton({
  plan,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/subscription/create",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            plan,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "خطا در ایجاد پرداخت"
        );
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error(error);

      alert(
        "متأسفانه ایجاد پرداخت انجام نشد."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className="
        mt-7
        flex w-full
        items-center
        justify-center
        gap-3
        rounded-2xl
        bg-gradient-to-l
        from-[#2E7D32]
        to-[#66BB6A]
        px-5 py-4
        text-sm
        font-black
        text-white
        shadow-[0_15px_40px_rgba(46,125,50,.2)]
        transition
        hover:shadow-[0_20px_50px_rgba(46,125,50,.3)]
        disabled:cursor-not-allowed
        disabled:opacity-60
      "
    >
      {loading ? (
        <>
          <Loader2
            size={18}
            className="animate-spin"
          />

          در حال انتقال...
        </>
      ) : (
        <>
          شروع یک ماه رایگان

          <ArrowLeft size={18} />
        </>
      )}
    </button>
  );
}