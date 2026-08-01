'use client'

import Image from 'next/image'
import { useState } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type DietaryTag = 'Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Dairy-Free' | 'Chef\'s Special'

interface Dish {
  name: string
  description: string
  price: number
  tags: DietaryTag[]
}

interface MenuCategory {
  id: string
  label: string
  subtitle: string
  dishes: Dish[]
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const MENU: MenuCategory[] = [
  {
    id: 'primi',
    label: 'Primi',
    subtitle: 'First courses & pasta',
    dishes: [
      {
        name: 'Strangolapreti al Burro Fuso',
        description:
          'Handmade spinach-and-bread dumplings tossed in browned alpine butter, sage, and aged Spressa cheese.',
        price: 18,
        tags: ['Vegetarian'],
      },
      {
        name: 'Risotto ai Porcini del Bosco',
        description:
          'Carnaroli risotto with foraged Dolomite porcini, white wine reduction, and a finish of black truffle oil.',
        price: 22,
        tags: ['Vegetarian', 'Gluten-Free'],
      },
      {
        name: 'Maltagliati con Ragù di Cervo',
        description:
          'Rough-cut egg pasta with slow-braised Dolomite venison, juniper berry, and rosemary ragù.',
        price: 26,
        tags: ["Chef's Special"],
      },
      {
        name: 'Zuppa d\'Orzo e Speck',
        description:
          'Traditional Tyrolean barley soup with smoked speck, root vegetables, and fresh parsley oil.',
        price: 14,
        tags: ['Dairy-Free'],
      },
    ],
  },
  {
    id: 'secondi',
    label: 'Secondi',
    subtitle: 'Main courses',
    dishes: [
      {
        name: 'Trota Salmonata di Fiume',
        description:
          'Pan-seared river trout fillet on a bed of celeriac purée, capers, lemon butter, and crispy herbs.',
        price: 32,
        tags: ['Gluten-Free', 'Dairy-Free'],
      },
      {
        name: 'Costolette di Capriolo',
        description:
          'Roasted roe deer cutlets with wild bilberry reduction, parsnip gratin, and glazed chanterelles.',
        price: 38,
        tags: ["Chef's Special", 'Gluten-Free'],
      },
      {
        name: 'Polenta e Funghi Misti',
        description:
          'Stone-ground yellow polenta topped with a medley of wild mushrooms, thyme, and smoked scamorza.',
        price: 24,
        tags: ['Vegetarian', 'Gluten-Free'],
      },
      {
        name: 'Filetto di Manzo al Lardo',
        description:
          'Beef tenderloin wrapped in Dolomite lardo, served with potato rosti and a red-wine jus.',
        price: 42,
        tags: ['Gluten-Free'],
      },
    ],
  },
]

// ─── Tag styling map ───────────────────────────────────────────────────────────

const TAG_STYLES: Record<DietaryTag, string> = {
  'Vegetarian':    'bg-emerald-50  text-emerald-700  ring-emerald-200/80',
  'Vegan':         'bg-lime-50     text-lime-700     ring-lime-200/80',
  'Gluten-Free':   'bg-amber-50    text-amber-700    ring-amber-200/80',
  'Dairy-Free':    'bg-sky-50      text-sky-700      ring-sky-200/80',
  "Chef's Special":'bg-rose-50     text-rose-700     ring-rose-200/80',
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function DietBadge({ tag }: { tag: DietaryTag }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide ring-1 ${TAG_STYLES[tag]}`}
    >
      {tag}
    </span>
  )
}

function DishRow({ dish }: { dish: Dish }) {
  return (
    <li className="group flex items-start gap-4 border-b border-border py-6 last:border-none">
      {/* Dish text */}
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h4 className="font-serif text-lg leading-snug text-card-foreground transition-colors duration-200 group-hover:text-primary">
            {dish.name}
          </h4>
          <span className="shrink-0 font-serif text-lg font-medium text-foreground">
            €&thinsp;{dish.price}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {dish.description}
        </p>
        {dish.tags.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Dietary information">
            {dish.tags.map((tag) => (
              <li key={tag}>
                <DietBadge tag={tag} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

function CategoryBlock({ category }: { category: MenuCategory }) {
  return (
    <div>
      {/* Category header */}
      <div className="flex items-end gap-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-muted-foreground">
            {category.subtitle}
          </p>
          <h3 className="mt-0.5 font-serif text-3xl italic text-foreground">
            {category.label}
          </h3>
        </div>
        {/* Ornamental rule */}
        <div className="mb-2 flex-1 border-b border-dashed border-border" />
      </div>

      {/* Dish list */}
      <ul className="mt-2" role="list">
        {category.dishes.map((dish) => (
          <DishRow key={dish.name} dish={dish} />
        ))}
      </ul>
    </div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function RestaurantSection() {
  const [activeTab, setActiveTab] = useState<string>(MENU[0].id)

  const activeCategory = MENU.find((c) => c.id === activeTab) ?? MENU[0]

  return (
    <section
      id="restaurant"
      className="scroll-mt-24 bg-card"
      aria-labelledby="restaurant-heading"
    >
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-0 lg:grid-cols-[1fr_1fr] xl:grid-cols-[5fr_7fr]">

          {/* ── Left: sticky image ──────────────────────────────────────────── */}
          <div className="relative hidden lg:block">
            <div className="sticky top-[var(--nav-h,72px)] h-[calc(100vh-var(--nav-h,72px))] overflow-hidden">
              <Image
                src="/restaurant-hero.jpg"
                alt="Elegant fine-dining plate at Arnika Ristorante with warm candlelight and Dolomite views"
                fill
                className="object-cover"
                sizes="(min-width: 1280px) 41vw, 50vw"
                priority={false}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-secondary/10 to-transparent" />

              {/* Caption card */}
              <div className="absolute bottom-10 left-8 right-8 rounded-2xl bg-card/90 p-6 backdrop-blur-sm">
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-muted-foreground">
                  Arnika Ristorante
                </p>
                <p className="mt-1 font-serif text-xl leading-snug text-card-foreground">
                  South Tyrolean cuisine, grown in the valley, cooked with intent.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Open daily &middot; Dinner 18:30 – 21:30
                </p>
              </div>
            </div>
          </div>

          {/* ── Right: menu list ─────────────────────────────────────────────── */}
          <div className="py-16 pl-0 lg:py-20 lg:pl-12 xl:pl-16">
            {/* Section header */}
            <div className="mb-10">
              <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-muted-foreground">
                Our kitchen
              </p>
              <h2
                id="restaurant-heading"
                className="mt-2 font-serif text-3xl leading-tight text-balance text-foreground md:text-4xl"
              >
                The menu
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                Seasonal produce from Trentino-Alto Adige farms, foraged herbs
                from the surrounding slopes, and mountain traditions interpreted
                with a light hand.
              </p>
            </div>

            {/* Category tabs */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="mb-10 flex gap-1 rounded-full border border-border bg-muted p-1 w-fit"
            >
              {MENU.map((cat) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={activeTab === cat.id}
                  aria-controls={`tabpanel-${cat.id}`}
                  id={`tab-${cat.id}`}
                  onClick={() => setActiveTab(cat.id)}
                  className={`rounded-full px-5 py-1.5 text-sm font-medium tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    activeTab === cat.id
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Active category panel */}
            <div
              id={`tabpanel-${activeCategory.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeCategory.id}`}
              key={activeCategory.id}
              className="animate-in fade-in-0 slide-in-from-bottom-2 duration-300"
            >
              <CategoryBlock category={activeCategory} />
            </div>

            {/* Footer note */}
            <p className="mt-10 text-xs text-muted-foreground">
              Prices include VAT. Please inform your server of any allergies or
              dietary requirements. Full allergen information available on request.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
