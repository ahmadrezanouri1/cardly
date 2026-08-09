"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
const router = useRouter();

const [notifications, setNotifications] = useState(true);
const [emailNotifications, setEmailNotifications] = useState(true);
const [marketing, setMarketing] = useState(false);
const [compactMode, setCompactMode] = useState(false);

const [saving, setSaving] = useState(false);
const [message, setMessage] = useState("");
const [error, setError] = useState("");

// =====================================================
// SAVE SETTINGS
// =====================================================

const handleSave = async () => {
setSaving(true);
setMessage("");
setError("");


try {
  // فعلاً تنظیمات در localStorage ذخیره می‌شوند.
  // بعداً می‌توانیم آنها را در جدول profiles/settings
  // در Supabase ذخیره کنیم.

  const settings = {
    notifications,
    emailNotifications,
    marketing,
    compactMode,
  };

  localStorage.setItem(
    "cardly-settings",
    JSON.stringify(settings)
  );

  setMessage("تنظیمات با موفقیت ذخیره شد.");
} catch (error) {
  console.error(error);

  setError(
    "ذخیره تنظیمات با مشکل مواجه شد."
  );
} finally {
  setSaving(false);
}
 

};

// =====================================================
// LOGOUT
// =====================================================

const handleLogout = async () => {
try {
await fetch(
"/api/auth?action=logout",
{
method: "POST",
}
);

 
  router.replace("/login");
  router.refresh();
} catch (error) {
  console.error(error);

  setError(
    "خروج از حساب ناموفق بود."
  );
}


};

// =====================================================
// DELETE ACCOUNT
// =====================================================

const handleDeleteAccount = () => {
const confirmed = window.confirm(
"آیا مطمئن هستید؟ حذف حساب قابل بازگشت نیست."
);

 
if (!confirmed) return;

alert(
  "برای امنیت بیشتر، حذف کامل حساب را بعداً به API اختصاصی متصل می‌کنیم."
);


};

// =====================================================
// LOAD SETTINGS
// =====================================================

useState(() => {
try {
const saved =
localStorage.getItem(
"cardly-settings"
);

  if (!saved) return;

  const settings =
    JSON.parse(saved);

  if (
    typeof settings.notifications ===
    "boolean"
  ) {
    setNotifications(
      settings.notifications
    );
  }

  if (
    typeof settings.emailNotifications ===
    "boolean"
  ) {
    setEmailNotifications(
      settings.emailNotifications
    );
  }

  if (
    typeof settings.marketing ===
    "boolean"
  ) {
    setMarketing(
      settings.marketing
    );
  }

  if (
    typeof settings.compactMode ===
    "boolean"
  ) {
    setCompactMode(
      settings.compactMode
    );
  }
} catch (error) {
  console.error(error);
}


});

// =====================================================
// PAGE
// =====================================================

return ( <main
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
        py-5
      "
    >
      <div>
        <p
          className="
            text-xs
            font-black
            tracking-[0.2em]
            text-green-600
          "
        >
          CARDLY
        </p>

        <h1
          className="
            mt-1
            text-2xl
            font-black
            text-gray-900
          "
        >
          تنظیمات
        </h1>
      </div>

      <button
        type="button"
        onClick={() =>
          router.push(
            "/dashboard"
          )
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
        HERO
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
      <div
        className="
          absolute
          -left-16
          -top-20
          h-56
          w-56
          rounded-full
          bg-white/10
        "
      />

      <div
        className="
          absolute
          -bottom-24
          right-20
          h-64
          w-64
          rounded-full
          bg-white/5
        "
      />

      <div className="relative">
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-white
            text-2xl
            shadow-lg
          "
        >
          ⚙️
        </div>

        <h2
          className="
            mt-5
            text-2xl
            font-black
          "
        >
          تنظیمات Cardly
        </h2>

        <p
          className="
            mt-2
            max-w-xl
            text-sm
            leading-7
            text-white/75
          "
        >
          حساب کاربری، اعلان‌ها و
          تجربه استفاده از Cardly را
          مطابق سلیقه خود تنظیم کنید.
        </p>
      </div>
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
          text-red-600
        "
      >
        {error}
      </div>
    )}

    {/* =================================================
        ACCOUNT
    ================================================= */}

    <section
      className="
        mt-6
        overflow-hidden
        rounded-[2rem]
        border
        border-gray-100
        bg-white
        shadow-sm
      "
    >
      <div
        className="
          border-b
          border-gray-100
          p-6
        "
      >
        <div className="flex items-center gap-4">
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              bg-green-50
              text-xl
            "
          >
            👤
          </div>

          <div>
            <h2
              className="
                font-black
                text-gray-900
              "
            >
              حساب کاربری
            </h2>

            <p
              className="
                mt-1
                text-sm
                text-gray-400
              "
            >
              مدیریت اطلاعات حساب
            </p>
          </div>
        </div>
      </div>

      <SettingLink
        title="پروفایل من"
        description="نام، ایمیل و اطلاعات شخصی"
        icon="👤"
        onClick={() =>
          router.push(
            "/profile"
          )
        }
      />

      <SettingLink
        title="امنیت حساب"
        description="مدیریت ورود و امنیت حساب"
        icon="🔐"
        onClick={() =>
          router.push(
            "/settings/security"
          )
        }
      />
    </section>

    {/* =================================================
        NOTIFICATIONS
    ================================================= */}

    <section
      className="
        mt-6
        overflow-hidden
        rounded-[2rem]
        border
        border-gray-100
        bg-white
        shadow-sm
      "
    >
      <div className="p-6">
        <SettingHeader
          icon="🔔"
          title="اعلان‌ها"
          description="کنترل اعلان‌هایی که از Cardly دریافت می‌کنید."
        />
      </div>

      <ToggleRow
        title="اعلان‌ها"
        description="فعال یا غیرفعال کردن تمام اعلان‌ها"
        checked={notifications}
        onChange={setNotifications}
      />

      <ToggleRow
        title="اعلان ایمیلی"
        description="دریافت اطلاع‌رسانی‌های مهم از طریق ایمیل"
        checked={emailNotifications}
        onChange={setEmailNotifications}
      />

      <ToggleRow
        title="پیشنهادها و اخبار"
        description="دریافت اخبار و پیشنهادهای Cardly"
        checked={marketing}
        onChange={setMarketing}
      />
    </section>

    {/* =================================================
        APPEARANCE
    ================================================= */}

    <section
      className="
        mt-6
        overflow-hidden
        rounded-[2rem]
        border
        border-gray-100
        bg-white
        shadow-sm
      "
    >
      <div className="p-6">
        <SettingHeader
          icon="🎨"
          title="نمایش"
          description="ظاهر و نحوه نمایش بخش‌های Cardly."
        />
      </div>

      <ToggleRow
        title="حالت فشرده"
        description="نمایش اطلاعات بیشتر در فضای کمتر"
        checked={compactMode}
        onChange={setCompactMode}
      />
    </section>

    {/* =================================================
        SAVE
    ================================================= */}

    <button
      type="button"
      onClick={handleSave}
      disabled={saving}
      className="
        mt-6
        w-full
        rounded-2xl
        bg-green-600
        py-4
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
      {saving
        ? "در حال ذخیره..."
        : "ذخیره تنظیمات"}
    </button>

    {/* =================================================
        DANGER ZONE
    ================================================= */}

    <section
      className="
        mt-8
        overflow-hidden
        rounded-[2rem]
        border
        border-red-100
        bg-red-50
      "
    >
      <div className="p-6">
        <div className="flex items-center gap-4">
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              bg-white
              text-xl
            "
          >
            ⚠️
          </div>

          <div>
            <h2
              className="
                font-black
                text-red-700
              "
            >
              بخش خطرناک
            </h2>

            <p
              className="
                mt-1
                text-sm
                text-red-500/70
              "
            >
              اقدامات حساس حساب کاربری
            </p>
          </div>
        </div>
      </div>

      <div
        className="
          border-t
          border-red-100
          p-6
        "
      >
        <div
          className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <h3
              className="
                font-bold
                text-red-700
              "
            >
              خروج از حساب
            </h3>

            <p
              className="
                mt-1
                text-sm
                text-red-500/70
              "
            >
              از حساب فعلی خود خارج شوید.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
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
            "
          >
            خروج
          </button>
        </div>
      </div>

      <div
        className="
          border-t
          border-red-100
          p-6
        "
      >
        <div
          className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <h3
              className="
                font-bold
                text-red-700
              "
            >
              حذف حساب
            </h3>

            <p
              className="
                mt-1
                text-sm
                text-red-500/70
              "
            >
              حذف حساب و اطلاعات مرتبط با آن.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDeleteAccount}
            className="
              rounded-xl
              border
              border-red-200
              bg-white
              px-6
              py-3
              text-sm
              font-bold
              text-red-600
              transition
              hover:bg-red-100
            "
          >
            حذف حساب
          </button>
        </div>
      </div>
    </section>

    {/* =================================================
        FOOTER
    ================================================= */}

    <div
      className="
        mt-8
        text-center
        text-xs
        text-gray-400
      "
    >
      Cardly
      <span className="mx-2">•</span>
      نسخه 1.0.0
    </div>
  </div>
</main>


);
}

// =====================================================
// SETTING HEADER
// =====================================================

function SettingHeader({
icon,
title,
description,
}: {
icon: string;
title: string;
description: string;
}) {
return ( <div className="flex items-center gap-4"> <div
     className="
       flex
       h-12
       w-12
       shrink-0
       items-center
       justify-center
       rounded-2xl
       bg-green-50
       text-xl
     "
   >
{icon} </div>

 
  <div>
    <h2
      className="
        font-black
        text-gray-900
      "
    >
      {title}
    </h2>

    <p
      className="
        mt-1
        text-sm
        leading-6
        text-gray-400
      "
    >
      {description}
    </p>
  </div>
</div>


);
}

// =====================================================
// SETTING LINK
// =====================================================

function SettingLink({
title,
description,
icon,
onClick,
}: {
title: string;
description: string;
icon: string;
onClick: () => void;
}) {
return ( <button
   type="button"
   onClick={onClick}
   className="
     flex
     w-full
     items-center
     gap-4
     border-t
     border-gray-100
     p-6
     text-right
     transition
     hover:bg-green-50/50
   "
 > <div
     className="
       flex
       h-11
       w-11
       shrink-0
       items-center
       justify-center
       rounded-xl
       bg-gray-50
     "
   >
{icon} </div>


  <div className="flex-1">
    <h3
      className="
        text-sm
        font-bold
        text-gray-800
      "
    >
      {title}
    </h3>

    <p
      className="
        mt-1
        text-xs
        text-gray-400
      "
    >
      {description}
    </p>
  </div>

  <span
    className="
      text-lg
      text-gray-300
    "
  >
    ←
  </span>
</button>
 

);
}

// =====================================================
// TOGGLE
// =====================================================

function ToggleRow({
title,
description,
checked,
onChange,
}: {
title: string;
description: string;
checked: boolean;
onChange: (value: boolean) => void;
}) {
return ( <div
   className="
     flex
     items-center
     justify-between
     gap-5
     border-t
     border-gray-100
     p-6
   "
 > <div> <h3
       className="
         text-sm
         font-bold
         text-gray-800
       "
     >
{title} </h3>


    <p
      className="
        mt-1
        text-xs
        leading-6
        text-gray-400
      "
    >
      {description}
    </p>
  </div>

  <button
    type="button"
    onClick={() =>
      onChange(!checked)
    }
    aria-pressed={checked}
    className={`
      relative
      h-7
      w-12
      shrink-0
      rounded-full
      transition
      ${
        checked
          ? "bg-green-600"
          : "bg-gray-200"
      }
    `}
  >
    <span
      className={`
        absolute
        top-1
        h-5
        w-5
        rounded-full
        bg-white
        shadow-sm
        transition-all
        ${
          checked
            ? "right-1"
            : "right-6"
        }
      `}
    />
  </button>
</div>


);
}
