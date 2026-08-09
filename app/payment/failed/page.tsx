
export default function PaymentFailedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-2xl">
          ✕
        </div>

        <h1 className="mt-6 text-2xl font-black text-gray-900">
          پرداخت ناموفق بود
        </h1>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          متأسفانه پرداخت اشتراک شما انجام نشد.
          لطفاً دوباره تلاش کنید.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <a
            href="/plan"
            className="rounded-2xl bg-green-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-green-700"
          >
            تلاش دوباره
          </a>

          <a
            href="/dashboard"
            className="rounded-2xl bg-gray-50 px-5 py-3.5 text-sm font-bold text-gray-700 transition hover:bg-gray-100"
          >
            بازگشت به داشبورد
          </a>
        </div>
      </div>
    </main>
  );
}

