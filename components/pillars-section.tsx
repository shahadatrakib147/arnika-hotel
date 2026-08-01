'use client'

import { Mountain, Moon, Waves } from 'lucide-react'

const pillars = [
  {
    icon: Mountain,
    label: 'Active & Outdoors',
    title: 'Alpine Active Basecamp',
    copy: 'Ski-bus stop at the gate and free guest bike hire. Built for people who came here to move.',
  },
  {
    icon: Waves,
    label: 'Wellness & Recovery',
    title: 'Move & Recover',
    copy: 'In-house wellness center with sauna and whirlpool to recover after the trails.',
  },
  {
    icon: Moon,
    label: 'Rest & Calm',
    title: 'Quiet by Design',
    copy: 'Human-only communal areas for guaranteed calm. Small pets welcome in-room.',
  },
]

export function PillarsSection() {
  return (
    <section
      id="pillars"
      className="scroll-mt-24 bg-background"
      aria-labelledby="pillars-heading"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-muted-foreground">
            Why guests return
          </p>
          <h2
            id="pillars-heading"
            className="mt-3 font-serif text-3xl leading-tight text-balance text-foreground md:text-4xl"
          >
            A unique experience,{' '}
            <em className="not-italic text-primary">three ways</em>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Every detail of Arnika Dolomiti MoveHotel is shaped around one
            idea: the mountains deserve your full presence.
          </p>
        </div>

        {/* Pillar cards */}
        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <li key={pillar.title}>
                <article className="group relative flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_12px_40px_-8px_oklch(0.435_0.052_152.5_/_0.14)]">
                  {/* Icon badge */}
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent transition-colors duration-300 group-hover:bg-primary/10">
                    <Icon
                      className="size-5 text-accent-foreground transition-colors duration-300 group-hover:text-primary"
                      aria-hidden="true"
                      strokeWidth={1.6}
                    />
                  </div>

                  {/* Text */}
                  <div className="flex flex-col gap-2">
                    <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-muted-foreground">
                      {pillar.label}
                    </p>
                    <h3 className="font-serif text-xl leading-snug text-card-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {pillar.copy}
                    </p>
                  </div>

                  {/* Subtle bottom accent line */}
                  <div className="absolute inset-x-8 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
