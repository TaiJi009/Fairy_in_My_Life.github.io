import { Blobs } from '../components/ragdoll/Blobs'
import {
  AdoptionSection,
  CareSection,
  FunSection,
  HealthSection,
  HeroSection,
  LooksSection,
  NicknamesSection,
  SelfCheckSection,
  TemperamentSection,
  TimelineSection,
} from '../components/ragdoll/GuideSections'
import { NavBar } from '../components/ragdoll/NavBar'
import { SiteFooter } from '../components/ragdoll/SiteFooter'

export function RagdollGuidePage() {
  return (
    <div className="relative min-h-full w-full overflow-x-hidden bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container dark:bg-zinc-950 dark:text-zinc-100 dark:selection:bg-violet-900/80 dark:selection:text-violet-100">
      <Blobs />
      <NavBar />
      <main className="relative mb-32 space-y-32 pt-24">
        <HeroSection />
        <NicknamesSection />
        <TimelineSection />
        <LooksSection />
        <TemperamentSection />
        <CareSection />
        <HealthSection />
        <SelfCheckSection />
        <AdoptionSection />
        <FunSection />
      </main>
      <SiteFooter />
    </div>
  )
}
