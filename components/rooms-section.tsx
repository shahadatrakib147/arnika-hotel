import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'

const rooms = [
  {
    name: 'Panorama Suite',
    image: '/room-panorama-suite.png',
    alt: 'Alpine suite with oak paneling and floor-to-ceiling mountain view window',
    size: '48 m² · Balcony',
    price: '€420',
    description:
      'Corner suite with a south-facing balcony over the Sella massif, freestanding tub and daybed.',
  },
  {
    name: 'Larch Spa Room',
    image: '/alpine-spa.png',
    alt: 'Alpine spa with dark stone soaking pool and larch wood walls',
    size: '34 m² · Spa access',
    price: '€310',
    description:
      'Quiet-wing room with private sauna access and direct passage to the thermal bathing floor.',
  },
  {
    name: "Chef's Table Retreat",
    image: '/alpine-dining.png',
    alt: 'South Tyrolean fine dining plate on a dark wood table by candlelight',
    size: '30 m² · Half board',
    price: '€280',
    description:
      'Includes a seat at the six-course mountain tasting menu and cellar tour with our sommelier.',
  },
]

export function RoomsSection() {
  return (
    <section
      id="rooms"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-20 md:px-8 md:py-28"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-primary">
            Rooms & Suites
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-balance text-foreground md:text-4xl">
            Forty-two rooms, every one facing the peaks
          </h2>
        </div>
        <Button
          variant="outline"
          render={<a href="#booking" />}
          nativeButton={false}
          className="h-11 w-fit rounded-full px-5"
        >
          View all rooms
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <li
            key={room.name}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
          >
            <div className="relative aspect-4/3 w-full overflow-hidden">
              <Image
                src={room.image}
                alt={room.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-xl text-card-foreground">
                  {room.name}
                </h3>
                <p className="text-sm font-medium text-primary">
                  {room.price}
                  <span className="text-xs text-muted-foreground"> / night</span>
                </p>
              </div>
              <p className="mt-1 text-xs tracking-[0.14em] uppercase text-muted-foreground">
                {room.size}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {room.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
