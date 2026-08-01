import { Bike, Footprints, UtensilsCrossed, Waves } from 'lucide-react'

const experiences = [
  {
    icon: Footprints,
    title: 'Guided trails',
    copy: 'Daily hikes with in-house alpine guides, from sunrise ridges to via ferrata routes.',
  },
  {
    icon: Bike,
    title: 'MoveHotel program',
    copy: 'E-bike depot, mobility studio and recovery coaching included in every stay.',
  },
  {
    icon: Waves,
    title: 'Thermal spa',
    copy: '1,100 m² of saunas, mountain-water pools and hay-bath rituals on the top floor.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Alpine kitchen',
    copy: 'Half-board tasting menus built on Dolomite dairies, foraged herbs and local game.',
    id: 'dining',
  },
]

export function ExperiencesSection() {
  return (
    <section
      id="experiences"
      className="scroll-mt-24 bg-secondary text-secondary-foreground"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-secondary-foreground/60">
            Move & Spa
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-balance md:text-4xl">
            A hotel built around movement, then rest
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((item) => (
            <li
              key={item.title}
              id={item.id}
              className="scroll-mt-24 border-t border-secondary-foreground/20 pt-6"
            >
              <item.icon
                className="size-6 text-secondary-foreground/70"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary-foreground/70">
                {item.copy}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
