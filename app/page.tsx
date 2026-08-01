import { ExperiencesSection } from '@/components/experiences-section'
import { HeroSection } from '@/components/hero-section'
import { JournalSection } from '@/components/journal-section'
import { PillarsSection } from '@/components/pillars-section'
import { RestaurantSection } from '@/components/restaurant-section'
import { RoomsSection } from '@/components/rooms-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <PillarsSection />
        <RestaurantSection />
        <RoomsSection />
        <ExperiencesSection />
        <JournalSection />
      </main>
      <SiteFooter />
    </>
  )
}
