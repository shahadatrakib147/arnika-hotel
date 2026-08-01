import { Mail, MapPin, Mountain, Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-border bg-background"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                <Mountain className="size-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-lg font-semibold text-foreground">
                  Arnika Dolomiti
                </span>
                <span className="mt-0.5 text-[0.65rem] font-medium tracking-[0.24em] uppercase text-muted-foreground">
                  MoveHotel
                </span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Booking direct on this page always gets you our lowest rate, a
              flexible cancellation window and complimentary spa access on
              arrival day.
            </p>
            <Button
              render={<a href="#booking" />}
              nativeButton={false}
              className="mt-6 h-11 rounded-full px-6"
            >
              Check availability
            </Button>
          </div>

          <address className="grid grid-cols-1 gap-4 text-sm not-italic sm:grid-cols-2 lg:gap-10">
            <p className="flex items-start gap-3 text-muted-foreground">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Strada Arnika 14
              <br />
              39033 Alta Badia (BZ), Italy
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+390471000000"
                className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="size-4 text-primary" aria-hidden="true" />
                +39 0471 000 000
              </a>
              <a
                href="mailto:stay@arnika-dolomiti.com"
                className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="size-4 text-primary" aria-hidden="true" />
                stay@arnika-dolomiti.com
              </a>
            </div>
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Arnika Dolomiti MoveHotel. All rights
            reserved.
          </p>
          <nav aria-label="Legal" className="flex gap-6">
            <a href="#top" className="transition-colors hover:text-primary">
              Privacy
            </a>
            <a href="#top" className="transition-colors hover:text-primary">
              Terms
            </a>
            <a href="#top" className="transition-colors hover:text-primary">
              Imprint
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
