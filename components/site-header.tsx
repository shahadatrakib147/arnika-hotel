'use client'

import { useEffect, useState } from 'react'
import { Menu, Mountain, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Rooms & Suites', href: '#rooms' },
  { label: 'Move & Spa', href: '#experiences' },
  { label: 'Dining', href: '#dining' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open
          ? 'border-b border-border bg-background/90 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-8">
        {/* Logo placeholder */}
        <a
          href="#top"
          className="flex items-center gap-3"
          aria-label="Arnika Dolomiti MoveHotel — home"
        >
          <span
            className={cn(
              'flex size-10 items-center justify-center rounded-full border transition-colors',
              scrolled || open
                ? 'border-primary/25 bg-primary/10 text-primary'
                : 'border-white/40 bg-white/15 text-white backdrop-blur-sm',
            )}
          >
            <Mountain className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                'font-serif text-lg font-semibold tracking-tight transition-colors md:text-xl',
                scrolled || open ? 'text-foreground' : 'text-white',
              )}
            >
              Arnika Dolomiti
            </span>
            <span
              className={cn(
                'mt-0.5 text-[0.65rem] font-medium tracking-[0.24em] uppercase transition-colors',
                scrolled || open ? 'text-muted-foreground' : 'text-white/75',
              )}
            >
              MoveHotel
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors',
                scrolled
                  ? 'text-muted-foreground hover:text-primary'
                  : 'text-white/85 hover:text-white',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            render={<a href="#booking" />}
            nativeButton={false}
            className={cn(
              'h-10 rounded-full px-5 text-sm',
              scrolled
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-white text-foreground hover:bg-white/90',
            )}
          >
            Book Now
          </Button>

          <Button
            variant="ghost"
            size="icon-lg"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className={cn(
              'rounded-full lg:hidden',
              scrolled || open
                ? 'text-foreground'
                : 'text-white hover:bg-white/15 hover:text-white',
            )}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-background lg:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-3.5 text-sm font-medium text-foreground last:border-b-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
