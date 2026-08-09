"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type CardType = "invitation" | "postcard";

type Card = {
id: string;
user_id: string;
type: CardType;
title?: string | null;
description?: string | null;
sender_name?: string | null;
receiver_name?: string | null;
message?: string | null;
image?: string | null;
background?: string | null;
event_date?: string | null;
event_time?: string | null;
location?: string | null;
phone?: string | null;
slug?: string | null;
qr_code?: string | null;
created_at?: string;
updated_at?: string;
};

type FilterType = "all" | "invitation" | "postcard";

export default function CardsPage() {
const router = useRouter();

const [cards, setCards] = useState<Card[]>([]);
const [loading, setLoading] = useState(true);

const [search, setSearch] = useState("");
const [filter, setFilter] =
useState<FilterType>("all");

const [error, setError] = useState("");
const [deletingId, setDeletingId] =
useState<string | null>(null);

// =====================================================
// LOAD CARDS
// =====================================================

useEffect(() => {
loadCards();
}, []);

const loadCards = async () => {
try {
setLoading(true);
setError("");

 
  // -----------------------------------------------
  // First check current user
  // -----------------------------------------------

  const authResponse = await fetch(
    "/api/auth?action=me",
    {
      cache: "no-store",
    }
  );

  const authResult =
    await authResponse.json();

  if (!authResponse.ok || !authResult.user) {
    router.replace("/login");
    return;
  }

  // -----------------------------------------------
  // Get cards
  //
  // مهم:
  // user_id از سمت client ارسال نمی‌شود.
  // API باید کاربر را از session تشخیص دهد.
  // -----------------------------------------------

  const response = await fetch(
    "/api/card",
    {
      cache: "no-store",
    }
  );

  const result =
    await response.json();

  if (!response.ok) {
    throw new Error(
      result.error ||
        "دریافت کارت‌ها ناموفق بود."
    );
  }

  setCards(
    Array.isArray(result.data)
      ? result.data
      : []
  );
} catch (error) {
  console.error(error);

  setError(
    error instanceof Error
      ? error.message
      : "دریافت کارت‌ها ناموفق بود."
  );
} finally {
  setLoading(false);
}
 

};

// =====================================================
// DELETE CARD
// =====================================================

const handleDelete = async (
id: string
) => {
const confirmed =
window.confirm(
"آیا مطمئن هستید که می‌خواهید این کارت را حذف کنید؟"
);

 
if (!confirmed) return;

try {
  setDeletingId(id);
  setError("");

  const response =
    await fetch(
      `/api/card?id=${id}`,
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

  setCards((current) =>
    current.filter(
      (card) => card.id !== id
    )
  );
} catch (error) {
  console.error(error);

  setError(
    error instanceof Error
      ? error.message
      : "حذف کارت ناموفق بود."
  );
} finally {
  setDeletingId(null);
}
 

};

// =====================================================
// FILTER
// =====================================================

const filteredCards =
useMemo(() => {
const query =
search.trim().toLowerCase();

 
  return cards.filter((card) => {
    const matchesType =
      filter === "all" ||
      card.type === filter;

    const searchableText = [
      card.title,
      card.description,
      card.sender_name,
      card.receiver_name,
      card.location,
      card.message,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !query ||
      searchableText.includes(query);

    return (
      matchesType &&
      matchesSearch
    );
  });
}, [cards, filter, search]);
 

// =====================================================
// COUNTS
// =====================================================

const invitationCount =
cards.filter(
(card) =>
card.type === "invitation"
).length;

const postcardCount =
cards.filter(
(card) =>
card.type === "postcard"
).length;

// =====================================================
// LOADING
// =====================================================

if (loading) {
return ( <main
     dir="rtl"
     className="
       min-h-screen
       bg-gray-50
       px-5
       py-8
     "
   > <div className="mx-auto max-w-6xl"> <div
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
          gap-5
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {[1, 2, 3, 4, 5, 6].map(
          (item) => (
            <div
              key={item}
              className="
                h-72
                animate-pulse
                rounded-[2rem]
                bg-gray-200
              "
            />
          )
        )}
      </div>
    </div>
  </main>
);
 

}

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
        max-w-6xl
        items-center
        justify-between
        gap-4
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
          کارت‌های من
        </h1>
      </div>

      <div className="flex gap-2">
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

       <button
  type="button"
  onClick={() => router.push("/dashboard/cards/create")}
  className="
    rounded-2xl
    bg-green-600
    px-6
    py-3
    text-sm
    font-black
    text-white
    transition
    hover:bg-green-700
  "
>
  + ساخت کارت جدید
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
      max-w-6xl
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
          -left-20
          -top-20
          h-64
          w-64
          rounded-full
          bg-white/10
        "
      />

      <div
        className="
          absolute
          -bottom-32
          right-20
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
          md:flex-row
          md:items-center
          md:justify-between
        "
      >
        <div>
          <p
            className="
              text-sm
              font-medium
              text-white/70
            "
          >
            مدیریت کارت‌ها
          </p>

          <h2
            className="
              mt-2
              text-3xl
              font-black
            "
          >
            همه کارت‌های شما
          </h2>

          <p
            className="
              mt-3
              max-w-xl
              text-sm
              leading-7
              text-white/75
            "
          >
            دعوت‌نامه‌ها و کارت‌پستال‌های
            خود را در یک مکان مدیریت کنید.
          </p>
        </div>

        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          <div
            className="
              rounded-2xl
              bg-white/10
              px-5
              py-4
              text-center
              backdrop-blur
            "
          >
            <p className="text-xs text-white/60">
              کل کارت‌ها
            </p>

            <p className="mt-1 text-3xl font-black">
              {cards.length}
            </p>
          </div>

          <div
            className="
              rounded-2xl
              bg-white/10
              px-5
              py-4
              text-center
              backdrop-blur
            "
          >
            <p className="text-xs text-white/60">
              دعوت‌نامه
            </p>

            <p className="mt-1 text-3xl font-black">
              {invitationCount}
            </p>
          </div>

          <div
            className="
              rounded-2xl
              bg-white/10
              px-5
              py-4
              text-center
              backdrop-blur
            "
          >
            <p className="text-xs text-white/60">
              پستال
            </p>

            <p className="mt-1 text-3xl font-black">
              {postcardCount}
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* =================================================
        ERROR
    ================================================= */}

    {error && (
      <div
        className="
          mt-5
          flex
          items-center
          justify-between
          gap-4
          rounded-2xl
          border
          border-red-100
          bg-red-50
          p-4
          text-sm
          text-red-600
        "
      >
        <span>{error}</span>

        <button
          type="button"
          onClick={loadCards}
          className="
            shrink-0
            rounded-lg
            bg-white
            px-3
            py-2
            font-bold
            text-red-600
          "
        >
          تلاش مجدد
        </button>
      </div>
    )}

    {/* =================================================
        SEARCH + FILTER
    ================================================= */}

    <section
      className="
        mt-6
        rounded-[2rem]
        border
        border-gray-100
        bg-white
        p-4
        shadow-sm
        sm:p-5
      "
    >
      <div
        className="
          flex
          flex-col
          gap-4
          lg:flex-row
        "
      >
        {/* Search */}

        <div className="relative flex-1">
          <span
            className="
              pointer-events-none
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              text-gray-400
            "
          >
            ⌕
          </span>

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
            placeholder="جستجوی کارت..."
            className="
              w-full
              rounded-xl
              border
              border-gray-200
              bg-gray-50
              py-3
              pr-11
              pl-4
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

        {/* Filters */}

        <div
          className="
            grid
            grid-cols-3
            gap-2
          "
        >
          <FilterButton
            active={filter === "all"}
            onClick={() =>
              setFilter("all")
            }
          >
            همه
          </FilterButton>

          <FilterButton
            active={
              filter === "invitation"
            }
            onClick={() =>
              setFilter(
                "invitation"
              )
            }
          >
            دعوت‌نامه
          </FilterButton>

          <FilterButton
            active={
              filter === "postcard"
            }
            onClick={() =>
              setFilter(
                "postcard"
              )
            }
          >
            پستال
          </FilterButton>
        </div>
      </div>
    </section>

    {/* =================================================
        EMPTY STATE
    ================================================= */}

    {filteredCards.length === 0 && (
      <section
        className="
          mt-6
          rounded-[2rem]
          border
          border-dashed
          border-gray-200
          bg-white
          px-6
          py-16
          text-center
        "
      >
        <div
          className="
            mx-auto
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-3xl
            bg-green-50
            text-3xl
          "
        >
          {cards.length === 0
            ? "✦"
            : "⌕"}
        </div>

        <h2
          className="
            mt-6
            text-xl
            font-black
            text-gray-900
          "
        >
          {cards.length === 0
            ? "هنوز کارتی نساخته‌اید"
            : "کارتی پیدا نشد"}
        </h2>

        <p
          className="
            mx-auto
            mt-2
            max-w-md
            text-sm
            leading-7
            text-gray-400
          "
        >
          {cards.length === 0
            ? "اولین دعوت‌نامه یا کارت‌پستال خود را بسازید و آن را با دیگران به اشتراک بگذارید."
            : "عبارت جستجو یا فیلتر انتخابی خود را تغییر دهید."}
        </p>

        {cards.length === 0 && (
          <button
            type="button"
            onClick={() =>
              router.push(
                "/dashboard/cards/create"
              )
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
              shadow-lg
              shadow-green-100
              transition
              hover:bg-green-700
            "
          >
            ساخت اولین کارت
          </button>
        )}
      </section>
    )}

    {/* =================================================
        CARDS GRID
    ================================================= */}

    {filteredCards.length > 0 && (
      <section
        className="
          mt-6
          grid
          gap-5
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {filteredCards.map(
          (card) => (
            <CardItem
              key={card.id}
              card={card}
              deleting={
                deletingId === card.id
              }
              onOpen={() =>
                router.push(
                  `/card/${card.id}`
                )
              }
              onEdit={() =>
                router.push(
                  `/dashboard/cards/${card.id}/edit`
                )
              }
              onDelete={() =>
                handleDelete(
                  card.id
                )
              }
            />
          )
        )}
      </section>
    )}
  </div>
</main>
 

);
}

// =====================================================
// FILTER BUTTON
// =====================================================

function FilterButton({
active,
onClick,
children,
}: {
active: boolean;
onClick: () => void;
children: React.ReactNode;
}) {
return (
<button
type="button"
onClick={onClick}
className={`         rounded-xl
        px-4
        py-3
        text-sm
        font-bold
        transition
        ${
          active
            ? "bg-green-600 text-white shadow-md shadow-green-100"
            : "bg-gray-50 text-gray-500 hover:bg-green-50 hover:text-green-600"
        }
      `}
>
{children} </button>
);
}

// =====================================================
// CARD ITEM
// =====================================================

function CardItem({
card,
deleting,
onOpen,
onEdit,
onDelete,
}: {
card: Card;
deleting: boolean;
onOpen: () => void;
onEdit: () => void;
onDelete: () => void;
}) {
const isInvitation =
card.type === "invitation";

const title =
card.title ||
(isInvitation
? "دعوت‌نامه بدون عنوان"
: "کارت‌پستال بدون عنوان");

return ( <article
   className="
     group
     overflow-hidden
     rounded-[2rem]
     border
     border-gray-100
     bg-white
     shadow-sm
     transition-all
     duration-300
     hover:-translate-y-1
     hover:shadow-xl
   "
 >
{/* Preview */}

 
  <button
    type="button"
    onClick={onOpen}
    className="
      relative
      block
      h-52
      w-full
      overflow-hidden
      text-right
    "
  >
    {card.image ? (
      <img
        src={card.image}
        alt={title}
        className="
          h-full
          w-full
          object-cover
          transition
          duration-500
          group-hover:scale-105
        "
      />
    ) : (
      <div
        className="
          flex
          h-full
          w-full
          items-center
          justify-center
          bg-gradient-to-br
          from-green-50
          via-white
          to-green-100
        "
      >
        <div className="text-center">
          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-white
              text-2xl
              shadow-sm
            "
          >
            {isInvitation
              ? "💌"
              : "📨"}
          </div>

          <p
            className="
              mt-3
              text-xs
              font-bold
              text-green-700
            "
          >
            {isInvitation
              ? "Invitation"
              : "Postcard"}
          </p>
        </div>
      </div>
    )}

    {/* Type */}

    <span
      className="
        absolute
        right-4
        top-4
        rounded-full
        bg-white/90
        px-3
        py-1.5
        text-xs
        font-bold
        text-green-700
        shadow-sm
        backdrop-blur
      "
    >
      {isInvitation
        ? "دعوت‌نامه"
        : "کارت‌پستال"}
    </span>
  </button>

  {/* Content */}

  <div className="p-5">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <h3
          className="
            truncate
            text-base
            font-black
            text-gray-900
          "
        >
          {title}
        </h3>

        {card.description && (
          <p
            className="
              mt-2
              line-clamp-2
              text-xs
              leading-6
              text-gray-400
            "
          >
            {card.description}
          </p>
        )}
      </div>

      <span
        className="
          shrink-0
          text-gray-300
        "
      >
        ⋮
      </span>
    </div>

    {/* Details */}

    <div
      className="
        mt-5
        space-y-2
        text-xs
      "
    >
      {card.event_date && (
        <div
          className="
            flex
            items-center
            gap-2
            text-gray-500
          "
        >
          <span>📅</span>

          <span>
            {formatDate(
              card.event_date
            )}
          </span>

          {card.event_time && (
            <>
              <span>•</span>

              <span dir="ltr">
                {card.event_time}
              </span>
            </>
          )}
        </div>
      )}

      {card.location && (
        <div
          className="
            flex
            items-center
            gap-2
            truncate
            text-gray-500
          "
        >
          <span>📍</span>

          <span className="truncate">
            {card.location}
          </span>
        </div>
      )}

      {card.receiver_name && (
        <div
          className="
            flex
            items-center
            gap-2
            text-gray-500
          "
        >
          <span>👤</span>

          <span>
            برای {card.receiver_name}
          </span>
        </div>
      )}
    </div>

    {/* Actions */}

    <div
      className="
        mt-5
        grid
        grid-cols-[1fr_auto_auto]
        gap-2
      "
    >
      <button
        type="button"
        onClick={onOpen}
        className="
          rounded-xl
          bg-green-600
          px-3
          py-2.5
          text-xs
          font-bold
          text-white
          transition
          hover:bg-green-700
        "
      >
        مشاهده
      </button>

      <button
        type="button"
        onClick={onEdit}
        className="
          rounded-xl
          bg-gray-100
          px-3
          py-2.5
          text-xs
          font-bold
          text-gray-600
          transition
          hover:bg-green-50
          hover:text-green-600
        "
      >
        ویرایش
      </button>

      <button
        type="button"
        onClick={onDelete}
        disabled={deleting}
        className="
          rounded-xl
          bg-red-50
          px-3
          py-2.5
          text-xs
          font-bold
          text-red-500
          transition
          hover:bg-red-100
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        {deleting
          ? "..."
          : "حذف"}
      </button>
    </div>
  </div>
</article>


);
}

// =====================================================
// DATE
// =====================================================

function formatDate(
date?: string | null
) {
if (!date) return "";

try {
return new Date(
date
).toLocaleDateString(
"fa-IR",
{
year: "numeric",
month: "long",
day: "numeric",
}
);
} catch {
return "";
}
}
