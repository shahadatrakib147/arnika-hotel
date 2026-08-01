import Image from 'next/image'
import { MapPin, Star } from 'lucide-react'

import { BookingForm } from '@/components/booking-form'

export function HeroSection() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] w-full">
      <Image
        src="/hero-dolomites.jpg"
        alt="Sunlit Dolomite peaks rising above an alpine valley"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-900/70 via-slate-900/40 to-slate-900/75"
      />

      <div className="mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-end gap-10 px-4 pt-28 pb-12 md:px-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-32 lg:pb-20">
        <div className="lg:col-span-7 lg:pr-8">
          <p className="flex items-center gap-2 text-xs font-medium tracking-[0.26em] uppercase text-white/80">
            <MapPin className="size-4" aria-hidden="true" />
            Alta Badia · South Tyrol, Italy
          </p>

          <h1 className="mt-5 font-serif text-4xl leading-[1.05] font-medium text-balance text-white sm:text-5xl lg:text-6xl">
            Move with the mountains at Arnika Dolomiti MoveHotel
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-white/85 sm:text-lg">
            A premium alpine retreat where guided trails, thermal spa rituals and
            South Tyrolean cuisine meet 1,600 metres of pure Dolomite air.
          </p>

          <dl className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div>
              <dt className="text-xs tracking-[0.18em] uppercase text-white/65">
                Rating
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                <Star
                  className="size-4 fill-white text-white"
                  aria-hidden="true"
                />
                4.9 · 862 reviews
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.18em] uppercase text-white/65">
                Suites
              </dt>
              <dd className="mt-1 text-sm font-medium text-white">
                42 mountain-view rooms
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.18em] uppercase text-white/65">
                From
              </dt>
              <dd className="mt-1 text-sm font-medium text-white">
                €280 / night, half board
              </dd>
            </div>
          </dl>
        </div>

        {/* Floating direct-booking lead form */}
        <div id="booking" className="scroll-mt-24 lg:col-span-5">
          <BookingForm />
        </div>
      </div>
    </section>
  )
}
