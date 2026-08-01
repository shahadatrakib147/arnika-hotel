'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

type DiaryEntry = {
  slug: string
  category: string
  categoryColor: string
  title: string
  date: string
  image: string
  alt: string
  /** Controls the aspect ratio of the card image to create staggered heights */
  tall: boolean
}

const entries: DiaryEntry[] = [
  {
    slug: 'kitchen-stories',
    category: 'Kitchen Stories',
    categoryColor: 'bg-amber-500/90 text-white',
    title: 'What our chef does with the last of the summer porcini',
    date: '14 July 2025',
    image: '/journal-kitchen.jpg',
    alt: 'Close-up of a chef plating a dish with porcini mushrooms',
    tall: true,
  },
  {
    slug: 'snow-trail-notes',
    category: 'Snow & Trail Notes',
    categoryColor: 'bg-sky-500/90 text-white',
    title: 'Early season snowpack: what the trails look like right now',
    date: '3 December 2025',
    image: '/journal-snow-trail.jpg',
    alt: 'Fresh snow on a Dolomite trail at sunrise',
    tall: false,
  },
  {
    slug: 'trail-running-guide',
    category: 'Active & Outdoors',
    categoryColor: 'bg-primary/90 text-white',
    title: 'Five trail runs you can start from the hotel gate',
    date: '28 June 2025',
    image: '/journal-trail-run.png',
    alt: 'Trail runner on an alpine path through Dolomite meadows',
    tall: true,
  },
  {
    slug: 'sauna-ritual',
    category: 'Move & Recover',
    categoryColor: 'bg-rose-500/90 text-white',
    title: 'The 20-minute post-ski sauna ritual our regulars swear by',
    date: '22 January 2026',
    image: '/journal-sauna.png',
    alt: 'Steam rising from hot sauna stones in alpine hotel wellness',
    tall: false,
  },
  {
    slug: 'morning-balcony',
    category: 'Quiet by Design',
    categoryColor: 'bg-stone-500/90 text-white',
    title: 'Why we keep the breakfast terrace phone-free until 9 am',
    date: '5 April 2026',
    image: '/journal-balcony.png',
    alt: 'Morning coffee on a Dolomite hotel balcony at sunrise',
    tall: false,
  },
]

function JournalCard({ entry }: { entry: DiaryEntry }) {
  return (
    <article className="group relative mb-5 break-inside-avoid overflow-hidden rounded-2xl">
      {/* Image */}
      <div
        className={`relative w-full overflow-hidden ${entry.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
      >
        <Image
          src={entry.image}
          alt={entry.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-105"
        />

        {/* Gradient overlay — strong scrim at the bottom for text legibility */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.42) 38%, rgba(0,0,0,0.0) 68%)',
          }}
          aria-hidden="true"
        />

        {/* Card content pinned to bottom */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 p-5">
          {/* Category badge */}
          <span
            className={`w-fit rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase ${entry.categoryColor}`}
          >
            {entry.category}
          </span>

          {/* Title */}
          <h3 className="font-serif text-[1.15rem] leading-snug text-white text-pretty">
            {entry.title}
          </h3>

          {/* Date + read-more row */}
          <div className="flex items-center justify-between">
            <time
              dateTime={entry.date}
              className="text-xs text-white/60 tracking-wide"
            >
              {entry.date}
            </time>
            <span className="flex items-center gap-1 text-[11px] font-medium text-white/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Read <ArrowRight className="size-3" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

export function JournalSection() {
  return (
    <section
      id="journal"
      className="scroll-mt-24 bg-secondary"
      aria-labelledby="journal-heading"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        {/* Section header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-secondary-foreground/50">
              Behind the scenes
            </p>
            <h2
              id="journal-heading"
              className="mt-3 font-serif text-3xl leading-tight text-balance text-secondary-foreground md:text-4xl"
            >
              The Backstage Pass{' '}
              <em className="not-italic text-primary">Journal</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/60">
              Real stories from the kitchen, the trails, and the rooms. No
              marketing copy — just honest dispatches from the hotel.
            </p>
          </div>

          <a
            href="#"
            className="group flex shrink-0 items-center gap-2 rounded-full border border-secondary-foreground/20 px-5 py-2.5 text-sm font-medium text-secondary-foreground/70 transition-all duration-200 hover:border-primary hover:text-primary"
          >
            All entries
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* CSS Masonry grid — columns-based */}
        <div
          className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3"
          role="list"
          aria-label="Journal entries"
        >
          {entries.map((entry) => (
            <div key={entry.slug} role="listitem">
              <JournalCard entry={entry} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
