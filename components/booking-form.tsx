'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Search,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type DateRange = { from: Date | null; to: Date | null }

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function isSameDay(a: Date, b: Date) {
  return startOfDay(a).getTime() === startOfDay(b).getTime()
}

function formatDate(date: Date | null) {
  if (!date) return ''
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Lightweight range calendar standing in for react-day-picker.
 * Swap <RangeCalendar /> for <DayPicker mode="range" /> to go live.
 */
function RangeCalendar({
  month,
  range,
  onMonthChange,
  onSelect,
}: {
  month: Date
  range: DateRange
  onMonthChange: (date: Date) => void
  onSelect: (date: Date) => void
}) {
  const today = startOfDay(new Date())

  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1)
    const total = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    const offset = (first.getDay() + 6) % 7 // Monday-first grid
    return [
      ...Array.from({ length: offset }, () => null),
      ...Array.from(
        { length: total },
        (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1),
      ),
    ]
  }, [month])

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Previous month"
          onClick={() =>
            onMonthChange(new Date(month.getFullYear(), month.getMonth() - 1, 1))
          }
          className="rounded-full"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </Button>
        <p className="text-sm font-medium text-foreground">
          {month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
        </p>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Next month"
          onClick={() =>
            onMonthChange(new Date(month.getFullYear(), month.getMonth() + 1, 1))
          }
          className="rounded-full"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAYS.map((day) => (
          <span
            key={day}
            className="pb-1 text-[0.7rem] font-medium tracking-wide text-muted-foreground"
          >
            {day}
          </span>
        ))}

        {days.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} aria-hidden="true" />

          const disabled = day < today
          const isFrom = range.from ? isSameDay(day, range.from) : false
          const isTo = range.to ? isSameDay(day, range.to) : false
          const inRange =
            range.from && range.to && day > range.from && day < range.to

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={disabled}
              aria-pressed={isFrom || isTo}
              onClick={() => onSelect(day)}
              className={cn(
                'mx-auto flex size-9 items-center justify-center rounded-full text-sm transition-colors',
                'hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                disabled && 'cursor-not-allowed text-muted-foreground/40 hover:bg-transparent',
                inRange && 'bg-accent text-accent-foreground',
                (isFrom || isTo) &&
                  'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
              )}
            >
              {day.getDate()}
            </button>
          )
        })}
      </div>

      <p className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">
        Minimum stay 2 nights · Best rate guaranteed when booking direct
      </p>
    </div>
  )
}

function GuestCounter({
  label,
  hint,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  hint: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background px-3 py-2.5">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus className="size-3.5" aria-hidden="true" />
        </Button>
        <span
          aria-live="polite"
          className="w-7 text-center text-sm font-medium tabular-nums text-foreground"
        >
          {value}
        </span>
        <Button
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Plus className="size-3.5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}

export function BookingForm() {
  const [range, setRange] = useState<DateRange>({ from: null, to: null })
  const [month, setMonth] = useState(() => startOfDay(new Date()))
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!calendarOpen) return
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setCalendarOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCalendarOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [calendarOpen])

  const nights =
    range.from && range.to
      ? Math.round((range.to.getTime() - range.from.getTime()) / 86_400_000)
      : 0

  function handleSelect(day: Date) {
    setSubmitted(false)
    if (!range.from || (range.from && range.to)) {
      setRange({ from: day, to: null })
      return
    }
    if (day <= range.from) {
      setRange({ from: day, to: null })
      return
    }
    setRange({ from: range.from, to: day })
    setCalendarOpen(false)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    console.log('[v0] Availability request:', {
      from: range.from?.toDateString() ?? null,
      to: range.to?.toDateString() ?? null,
      adults,
      children,
    })
  }

  const rangeLabel =
    range.from && range.to
      ? `${formatDate(range.from)} — ${formatDate(range.to)}`
      : range.from
        ? `${formatDate(range.from)} — Select check-out`
        : ''

  return (
    <div
      ref={containerRef}
      className="w-full rounded-2xl border border-border/80 bg-card/95 p-5 shadow-2xl shadow-foreground/10 backdrop-blur-md sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-serif text-2xl leading-tight text-card-foreground">
            Book direct
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            No booking fees · Free cancellation up to 7 days
          </p>
        </div>
        <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
          Best rate
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Date range picker */}
        <div className="relative">
          <label
            htmlFor="stay-dates"
            className="mb-1.5 block text-xs font-medium tracking-[0.14em] uppercase text-muted-foreground"
          >
            Your stay
          </label>
          <button
            id="stay-dates"
            type="button"
            aria-haspopup="dialog"
            aria-expanded={calendarOpen}
            onClick={() => setCalendarOpen((v) => !v)}
            className="flex w-full items-center gap-3 rounded-xl border border-border bg-background px-3 py-3 text-left transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <CalendarDays
              className="size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-foreground">
                {rangeLabel || 'Check-in — Check-out'}
              </span>
              <span className="block text-xs text-muted-foreground">
                {nights > 0
                  ? `${nights} ${nights === 1 ? 'night' : 'nights'} in the Dolomites`
                  : 'Select your arrival and departure'}
              </span>
            </span>
          </button>

          {calendarOpen ? (
            <div
              role="dialog"
              aria-label="Select your stay dates"
              className="absolute top-full left-0 z-30 mt-2 w-full rounded-xl border border-border bg-popover p-4 shadow-xl sm:w-80"
            >
              <RangeCalendar
                month={month}
                range={range}
                onMonthChange={setMonth}
                onSelect={handleSelect}
              />
            </div>
          ) : null}
        </div>

        {/* Guests */}
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1.5 text-xs font-medium tracking-[0.14em] uppercase text-muted-foreground">
            Guests
          </legend>
          <GuestCounter
            label="Adults"
            hint="Age 13+"
            value={adults}
            min={1}
            max={8}
            onChange={setAdults}
          />
          <GuestCounter
            label="Children"
            hint="Age 0–12"
            value={children}
            min={0}
            max={6}
            onChange={setChildren}
          />
        </fieldset>

        <Button
          type="submit"
          className="h-12 w-full rounded-xl bg-primary text-sm font-semibold tracking-wide text-primary-foreground hover:bg-primary/90"
        >
          <Search className="size-4" aria-hidden="true" />
          Check Availability
        </Button>

        <p
          aria-live="polite"
          className={cn(
            'text-center text-xs',
            submitted ? 'text-primary' : 'text-muted-foreground',
          )}
        >
          {submitted
            ? range.from && range.to
              ? `Searching ${nights} ${nights === 1 ? 'night' : 'nights'} for ${adults + children} ${adults + children === 1 ? 'guest' : 'guests'}…`
              : 'Please choose your check-in and check-out dates.'
            : 'Instant confirmation · +39 0471 000 000'}
        </p>
      </form>
    </div>
  )
}
