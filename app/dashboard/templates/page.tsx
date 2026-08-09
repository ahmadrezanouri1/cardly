
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type TemplateType =
  | "invitation"
  | "postcard";

type Template = {
  id: string;
  title: string;
  description: string;
  type: TemplateType;
  category: string;
  emoji: string;
  background: string;
  accent: string;
  popular?: boolean;
};

const templates: Template[] = [
  {
    id: "wedding",
    title: "عروسی کلاسیک",
    description: "یک دعوت‌نامه شیک و احساسی برای مراسم عروسی",
    type: "invitation",
    category: "عروسی",
    emoji: "💍",
    background:
      "linear-gradient(135deg, #166534, #22c55e)",
    accent: "#dcfce7",
    popular: true,
  },
  {
    id: "birthday",
    title: "تولد",
    description: "قالبی شاد و جذاب برای دعوت به جشن تولد",
    type: "invitation",
    category: "تولد",
    emoji: "🎂",
    background:
      "linear-gradient(135deg, #7c3aed, #ec4899)",
    accent: "#f5f3ff",
    popular: true,
  },
  {
    id: "minimal",
    title: "مینیمال",
    description: "طراحی ساده، تمیز و مدرن برای هر مناسبت",
    type: "invitation",
    category: "مینیمال",
    emoji: "✨",
    background:
      "linear-gradient(135deg, #111827, #374151)",
    accent: "#f3f4f6",
  },
  {
    id: "romantic",
    title: "رمانتیک",
    description: "برای پیام‌های خاص و لحظه‌های عاشقانه",
    type: "postcard",
    category: "عاشقانه",
    emoji: "❤️",
    background:
      "linear-gradient(135deg, #be123c, #fb7185)",
    accent: "#fff1f2",
  },
  {
    id: "thank-you",
    title: "تشکر",
    description: "یک کارت زیبا برای تشکر از یک شخص خاص",
    type: "postcard",
    category: "تشکر",
    emoji: "🙏",
    background:
      "linear-gradient(135deg, #0369a1, #38bdf8)",
    accent: "#f0f9ff",
  },
  {
    id: "friendship",
    title: "دوستی",
    description: "کارت دوستانه برای بهترین دوست‌ها",
    type: "postcard",
    category: "دوستی",
    emoji: "🤝",
    background:
      "linear-gradient(135deg, #047857, #34d399)",
    accent: "#ecfdf5",
  },
  {
    id: "party",
    title: "جشن",
    description: "قالبی پرانرژی برای جشن‌ها و مهمانی‌ها",
    type: "invitation",
    category: "جشن",
    emoji: "🎉",
    background:
      "linear-gradient(135deg, #c2410c, #f97316)",
    accent: "#fff7ed",
  },
  {
    id: "elegant",
    title: "لوکس",
    description: "طراحی لوکس برای مراسم و رویدادهای خاص",
    type: "invitation",
    category: "لوکس",
    emoji: "👑",
    background:
      "linear-gradient(135deg, #18181b, #52525b)",
    accent: "#fafafa",
  },
];

const categories = [
  "همه",
  "دعوت‌نامه",
  "کارت‌پستال",
  "عروسی",
  "تولد",
  "عاشقانه",
  "مینیمال",
  "جشن",
];

export default function TemplatesPage() {
  const router = useRouter();

  const [category, setCategory] =
    useState("همه");

  const [search, setSearch] =
    useState("");

  const [selectedTemplate, setSelectedTemplate] =
    useState<Template | null>(null);

  const filteredTemplates =
    useMemo(() => {
      return templates.filter(
        (template) => {
          const matchesCategory =
            category === "همه" ||
            (category === "دعوت‌نامه" &&
              template.type ===
                "invitation") ||
            (category === "کارت‌پستال" &&
              template.type ===
                "postcard") ||
            template.category ===
              category;

          const searchText =
            search
              .trim()
              .toLowerCase();

          const matchesSearch =
            !searchText ||
            template.title
              .toLowerCase()
              .includes(searchText) ||
            template.description
              .toLowerCase()
              .includes(searchText);

          return (
            matchesCategory &&
            matchesSearch
          );
        }
      );
    }, [category, search]);

  const createFromTemplate = (
    template: Template
  ) => {
    router.push(
      `/dashboard/cards/create?template=${template.id}`
    );
  };

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-gray-50
        px-5
        py-8
      "
    >
      <div
        className="
          mx-auto
          max-w-7xl
        "
      >

        {/* ==========================================
            HEADER
        ========================================== */}

        <div
          className="
            flex
            flex-col
            gap-6
            lg:flex-row
            lg:items-end
            lg:justify-between
          "
        >
          <div>

            <div
              className="
                mb-3
                flex
                items-center
                gap-2
              "
            >
              <span
                className="
                  rounded-full
                  bg-green-50
                  px-3
                  py-1
                  text-xs
                  font-black
                  text-green-600
                "
              >
                CARDLY
              </span>

              <span className="text-xs text-gray-300">
                /
              </span>

              <span className="text-xs text-gray-400">
                Templates
              </span>
            </div>

            <h1
              className="
                text-3xl
                font-black
                tracking-tight
                text-gray-900
                sm:text-4xl
              "
            >
              قالب مورد علاقه‌ات را انتخاب کن
            </h1>

            <p
              className="
                mt-3
                max-w-2xl
                text-sm
                leading-7
                text-gray-500
              "
            >
              از بین قالب‌های آماده Cardly انتخاب کن،
              شخصی‌سازی کن و کارت خودت را در چند دقیقه
              بساز.
            </p>

          </div>

          <button
            onClick={() =>
              router.push(
                "/dashboard/cards/create"
              )
            }
            className="
              rounded-2xl
              bg-green-600
              px-6
              py-3.5
              text-sm
              font-black
              text-white
              shadow-lg
              shadow-green-100
              transition
              hover:bg-green-700
            "
          >
            + ساخت کارت از صفر
          </button>

        </div>

        {/* ==========================================
            SEARCH
        ========================================== */}

        <div
          className="
            mt-8
            rounded-[2rem]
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
              flex-col
              gap-4
              lg:flex-row
              lg:items-center
            "
          >

            <div
              className="
                relative
                flex-1
              "
            >
              <span
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              >
                🔍
              </span>

              <input
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
                placeholder="جستجوی قالب..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-200
                  bg-gray-50
                  py-3.5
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

            <div
              className="
                flex
                gap-2
                overflow-x-auto
                pb-1
              "
            >
              {categories.map(
                (item) => (
                  <button
                    key={item}
                    onClick={() =>
                      setCategory(item)
                    }
                    className={`
                      shrink-0
                      rounded-xl
                      px-4
                      py-2.5
                      text-xs
                      font-bold
                      transition
                      ${
                        category ===
                        item
                          ? "bg-green-600 text-white shadow-sm"
                          : "bg-gray-50 text-gray-500 hover:bg-green-50 hover:text-green-600"
                      }
                    `}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

          </div>
        </div>

        {/* ==========================================
            FEATURED
        ========================================== */}

        {category === "همه" &&
          !search && (
            <section className="mt-8">

              <div
                className="
                  mb-5
                  flex
                  items-center
                  justify-between
                "
              >
                <div>
                  <h2
                    className="
                      text-xl
                      font-black
                      text-gray-900
                    "
                  >
                    قالب‌های محبوب
                  </h2>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-gray-400
                    "
                  >
                    انتخاب‌های محبوب کاربران
                  </p>
                </div>

                <span
                  className="
                    rounded-full
                    bg-green-50
                    px-3
                    py-1
                    text-xs
                    font-bold
                    text-green-600
                  "
                >
                  Popular
                </span>
              </div>

              <div
                className="
                  grid
                  grid-cols-1
                  gap-5
                  md:grid-cols-2
                "
              >
                {templates
                  .filter(
                    (template) =>
                      template.popular
                  )
                  .map(
                    (template) => (
                      <FeaturedTemplate
                        key={template.id}
                        template={template}
                        onUse={() =>
                          createFromTemplate(
                            template
                          )
                        }
                        onPreview={() =>
                          setSelectedTemplate(
                            template
                          )
                        }
                      />
                    )
                  )}
              </div>

            </section>
          )}

        {/* ==========================================
            ALL TEMPLATES
        ========================================== */}

        <section className="mt-10">

          <div
            className="
              mb-5
              flex
              items-end
              justify-between
            "
          >
            <div>

              <h2
                className="
                  text-xl
                  font-black
                  text-gray-900
                "
              >
                {search ||
                category !== "همه"
                  ? "نتایج قالب‌ها"
                  : "همه قالب‌ها"}
              </h2>

              <p
                className="
                  mt-1
                  text-xs
                  text-gray-400
                "
              >
                {filteredTemplates.length} قالب
                موجود است
              </p>

            </div>
          </div>

          {filteredTemplates.length ===
          0 ? (
            <div
              className="
                rounded-[2rem]
                border
                border-gray-100
                bg-white
                p-12
                text-center
              "
            >
              <div className="text-5xl">
                🔍
              </div>

              <h3
                className="
                  mt-5
                  font-black
                  text-gray-900
                "
              >
                قالبی پیدا نشد
              </h3>

              <p
                className="
                  mt-2
                  text-sm
                  text-gray-400
                "
              >
                عبارت جستجو یا دسته‌بندی را تغییر بده.
              </p>
            </div>
          ) : (
            <div
              className="
                grid
                grid-cols-1
                gap-5
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
              "
            >
              {filteredTemplates.map(
                (template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onUse={() =>
                      createFromTemplate(
                        template
                      )
                    }
                    onPreview={() =>
                      setSelectedTemplate(
                        template
                      )
                    }
                  />
                )
              )}
            </div>
          )}

        </section>

      </div>

      {/* ============================================
          PREVIEW MODAL
      ============================================ */}

      {selectedTemplate && (
        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/50
            p-5
            backdrop-blur-sm
          "
          onClick={() =>
            setSelectedTemplate(null)
          }
        >

          <div
            className="
              w-full
              max-w-md
              overflow-hidden
              rounded-[2rem]
              bg-white
              shadow-2xl
            "
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div
              className="
                relative
                flex
                min-h-[500px]
                flex-col
                items-center
                justify-center
                overflow-hidden
                p-8
                text-center
                text-white
              "
              style={{
                background:
                  selectedTemplate.background,
              }}
            >

              <div
                className="
                  absolute
                  -left-20
                  -top-20
                  h-56
                  w-56
                  rounded-full
                  border
                  border-white/10
                "
              />

              <div
                className="
                  absolute
                  -bottom-20
                  -right-20
                  h-64
                  w-64
                  rounded-full
                  border
                  border-white/10
                "
              />

              <div
                className="
                  relative
                  text-6xl
                "
              >
                {selectedTemplate.emoji}
              </div>

              <p
                className="
                  relative
                  mt-7
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.3em]
                  text-white/60
                "
              >
                {selectedTemplate.type ===
                "invitation"
                  ? "INVITATION"
                  : "POSTCARD"}
              </p>

              <h2
                className="
                  relative
                  mt-5
                  text-3xl
                  font-black
                "
              >
                {selectedTemplate.title}
              </h2>

              <p
                className="
                  relative
                  mt-4
                  max-w-xs
                  text-sm
                  leading-7
                  text-white/80
                "
              >
                {selectedTemplate.description}
              </p>

            </div>

            <div className="p-5">

              <button
                onClick={() =>
                  createFromTemplate(
                    selectedTemplate
                  )
                }
                className="
                  w-full
                  rounded-xl
                  bg-green-600
                  py-3.5
                  text-sm
                  font-black
                  text-white
                  transition
                  hover:bg-green-700
                "
              >
                استفاده از این قالب
              </button>

              <button
                onClick={() =>
                  setSelectedTemplate(null)
                }
                className="
                  mt-2
                  w-full
                  rounded-xl
                  py-3
                  text-sm
                  font-bold
                  text-gray-500
                  transition
                  hover:bg-gray-50
                "
              >
                بستن
              </button>

            </div>

          </div>

        </div>
      )}

    </main>
  );
}

// =====================================================
// FEATURED TEMPLATE
// =====================================================

function FeaturedTemplate({
  template,
  onUse,
  onPreview,
}: {
  template: Template;
  onUse: () => void;
  onPreview: () => void;
}) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-[2rem]
        border
        border-gray-100
        bg-white
        shadow-sm
        transition
        hover:-translate-y-1
        hover:shadow-xl
      "
    >

      <div
        className="
          relative
          min-h-[280px]
          overflow-hidden
          p-8
          text-white
        "
        style={{
          background:
            template.background,
        }}
      >

        <div
          className="
            absolute
            -left-16
            -top-16
            h-48
            w-48
            rounded-full
            border
            border-white/10
          "
        />

        <div
          className="
            absolute
            -bottom-20
            -right-10
            h-56
            w-56
            rounded-full
            border
            border-white/10
          "
        />

        <div className="relative">

          <span
            className="
              rounded-full
              bg-white/15
              px-3
              py-1
              text-xs
              font-bold
              backdrop-blur
            "
          >
            محبوب کاربران
          </span>

          <div
            className="
              mt-10
              text-6xl
            "
          >
            {template.emoji}
          </div>

          <h3
            className="
              mt-5
              text-2xl
              font-black
            "
          >
            {template.title}
          </h3>

          <p
            className="
              mt-2
              max-w-sm
              text-sm
              leading-7
              text-white/70
            "
          >
            {template.description}
          </p>

        </div>
      </div>

      <div
        className="
          flex
          gap-2
          p-4
        "
      >

        <button
          onClick={onPreview}
          className="
            flex-1
            rounded-xl
            border
            border-gray-200
            py-3
            text-sm
            font-bold
            text-gray-600
            transition
            hover:border-green-300
            hover:text-green-600
          "
        >
          پیش‌نمایش
        </button>

        <button
          onClick={onUse}
          className="
            flex-1
            rounded-xl
            bg-green-600
            py-3
            text-sm
            font-black
            text-white
            transition
            hover:bg-green-700
          "
        >
          استفاده
        </button>

      </div>
    </div>
  );
}

// =====================================================
// TEMPLATE CARD
// =====================================================

function TemplateCard({
  template,
  onUse,
  onPreview,
}: {
  template: Template;
  onUse: () => void;
  onPreview: () => void;
}) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-[2rem]
        border
        border-gray-100
        bg-white
        shadow-sm
        transition
        hover:-translate-y-1
        hover:shadow-xl
      "
    >

      <div
        className="
          relative
          h-64
          overflow-hidden
          p-6
          text-white
        "
        style={{
          background:
            template.background,
        }}
      >

        <div
          className="
            absolute
            -left-12
            -top-12
            h-40
            w-40
            rounded-full
            border
            border-white/10
          "
        />

        <div
          className="
            absolute
            -bottom-16
            -right-10
            h-44
            w-44
            rounded-full
            border
            border-white/10
          "
        />

        <div
          className="
            relative
            flex
            h-full
            flex-col
            items-center
            justify-center
            text-center
          "
        >

          <div
            className="
              text-5xl
              transition
              duration-300
              group-hover:scale-110
            "
          >
            {template.emoji}
          </div>

          <p
            className="
              mt-4
              text-[10px]
              font-bold
              uppercase
              tracking-[0.3em]
              text-white/50
            "
          >
            {template.type ===
            "invitation"
              ? "INVITATION"
              : "POSTCARD"}
          </p>

          <h3
            className="
              mt-3
              text-xl
              font-black
            "
          >
            {template.title}
          </h3>

        </div>

      </div>

      <div className="p-5">

        <p
          className="
            min-h-[48px]
            text-xs
            leading-6
            text-gray-400
          "
        >
          {template.description}
        </p>

        <div
          className="
            mt-4
            flex
            gap-2
          "
        >

          <button
            onClick={onPreview}
            className="
              flex-1
              rounded-xl
              border
              border-gray-200
              py-2.5
              text-xs
              font-bold
              text-gray-600
              transition
              hover:border-green-300
              hover:text-green-600
            "
          >
            مشاهده
          </button>

          <button
            onClick={onUse}
            className="
              flex-1
              rounded-xl
              bg-green-600
              py-2.5
              text-xs
              font-black
              text-white
              transition
              hover:bg-green-700
            "
          >
            استفاده
          </button>

        </div>

      </div>

    </div>
  );
}

