import { useCallback } from 'react'
import { useI18n } from '../../providers/I18nProvider'
import SplitText from '../SplitText'

const coat = [
  { key: 'seal' as const, hex: '#4E3629' },
  { key: 'blue' as const, hex: '#8E99AF' },
  { key: 'chocolate' as const, hex: '#7B3F00' },
  { key: 'lilac' as const, hex: '#C8A2C8' },
  { key: 'red' as const, hex: '#FF4500' },
  { key: 'cream' as const, hex: '#FFFDD0' },
]

export function HeroSection() {
  const { t, locale } = useI18n()

  const handleAnimationComplete = useCallback(() => {
    console.log('All letters have animated!')
  }, [])

  return (
    <section
      className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-8 text-center lg:flex-row lg:text-left"
      id="about"
    >
      <div className="flex-1 space-y-8">
        <div className="inline-flex items-center rounded-full bg-secondary-container px-4 py-2 text-xs font-bold uppercase tracking-widest text-on-secondary-container dark:bg-violet-900/40 dark:text-violet-100">
          {t('hero.badge')}
        </div>
        <h1 className="text-6xl font-bold leading-[1.1] tracking-tight md:text-8xl">
          <SplitText
            key={locale}
            text={t('hero.title')}
            className="hero-title-split font-bold text-6xl leading-[1.1] tracking-tight md:text-8xl"
            delay={50}
            duration={1.25}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            tag="span"
            onLetterAnimationComplete={handleAnimationComplete}
          />
        </h1>
        <p className="max-w-2xl text-xl leading-relaxed text-on-surface-variant dark:text-zinc-400 md:text-2xl">
          {t('hero.body')}
        </p>
        <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-bold text-on-primary shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95 dark:bg-violet-600 dark:text-white"
          >
            {t('hero.ctaPrimary')}
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <button
            type="button"
            className="rounded-full bg-surface-container-high px-8 py-4 font-bold text-primary transition-all hover:bg-surface-container-highest dark:bg-zinc-800 dark:text-violet-300 dark:hover:bg-zinc-700"
          >
            {t('hero.ctaSecondary')}
          </button>
        </div>
      </div>
      <div className="relative flex-1">
        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-tr from-surface-container-high to-surface-container p-12 shadow-2xl dark:from-zinc-800 dark:to-zinc-900">
          <span className="pointer-events-none absolute -bottom-10 -right-10 select-none text-[15rem] font-bold text-primary-fixed-dim opacity-10 dark:text-violet-500/20">
            {t('hero.pure')}
          </span>
          <div className="relative z-10 text-center">
            <span
              className="material-symbols-outlined mb-6 block text-[120px] text-primary dark:text-violet-400"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              pets
            </span>
            <h3 className="text-3xl font-bold text-on-surface dark:text-zinc-100">{t('hero.cardTitle')}</h3>
            <p className="mt-2 text-on-surface-variant dark:text-zinc-400">{t('hero.cardSubtitle')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function NicknamesSection() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-8">
      <h2 className="mb-12 text-center text-3xl font-bold dark:text-zinc-100">{t('nicknames.title')}</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-6 rounded-lg bg-surface-container-low p-10 transition-colors hover:bg-surface-container dark:bg-zinc-900/50 dark:hover:bg-zinc-800/80">
          <span className="material-symbols-outlined text-4xl text-primary dark:text-violet-400">auto_awesome</span>
          <h3 className="text-2xl font-bold dark:text-zinc-100">{t('nicknames.fairyTitle')}</h3>
          <p className="text-on-surface-variant dark:text-zinc-400">{t('nicknames.fairyBody')}</p>
        </div>
        <div className="scale-105 space-y-6 rounded-lg bg-primary-container p-10 text-on-primary-container shadow-xl dark:bg-violet-900/70 dark:text-violet-100">
          <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            favorite
          </span>
          <h3 className="text-2xl font-bold">{t('nicknames.puppyTitle')}</h3>
          <p className="opacity-80">{t('nicknames.puppyBody')}</p>
          <div className="flex flex-wrap gap-2 pt-4">
            <span className="rounded-full bg-on-primary-container/10 px-3 py-1 text-xs font-bold uppercase dark:bg-white/10">
              {t('nicknames.tagGentle')}
            </span>
            <span className="rounded-full bg-on-primary-container/10 px-3 py-1 text-xs font-bold uppercase dark:bg-white/10">
              {t('nicknames.tagQuiet')}
            </span>
            <span className="rounded-full bg-on-primary-container/10 px-3 py-1 text-xs font-bold uppercase dark:bg-white/10">
              {t('nicknames.tagAffectionate')}
            </span>
          </div>
        </div>
        <div className="space-y-6 rounded-lg bg-surface-container-low p-10 transition-colors hover:bg-surface-container dark:bg-zinc-900/50 dark:hover:bg-zinc-800/80">
          <span className="material-symbols-outlined text-4xl text-primary dark:text-violet-400">shopping_basket</span>
          <h3 className="text-2xl font-bold dark:text-zinc-100">{t('nicknames.ragdollTitle')}</h3>
          <p className="text-on-surface-variant dark:text-zinc-400">{t('nicknames.ragdollBody')}</p>
        </div>
      </div>
    </section>
  )
}

export function TimelineSection() {
  const { t } = useI18n()

  return (
    <section className="bg-surface-container-low px-8 py-24 dark:bg-zinc-900/40">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-16 text-center text-4xl font-bold dark:text-zinc-100">{t('timeline.title')}</h2>
        <div className="relative space-y-12 before:absolute before:left-8 before:h-full before:w-1 before:bg-primary/20 dark:before:bg-violet-500/30">
          <div className="group relative pl-24">
            <div className="absolute left-6 top-0 z-10 h-5 w-5 rounded-full bg-primary ring-8 ring-surface-container-low transition-transform group-hover:scale-125 dark:bg-violet-500 dark:ring-zinc-900" />
            <h4 className="text-xl font-bold text-primary dark:text-violet-400">{t('timeline.t1Title')}</h4>
            <p className="mt-2 text-lg text-on-surface-variant dark:text-zinc-400">{t('timeline.t1Body')}</p>
          </div>
          <div className="group relative pl-24">
            <div className="absolute left-6 top-0 z-10 h-5 w-5 rounded-full bg-primary ring-8 ring-surface-container-low transition-transform group-hover:scale-125 dark:bg-violet-500 dark:ring-zinc-900" />
            <h4 className="text-xl font-bold text-primary dark:text-violet-400">{t('timeline.t2Title')}</h4>
            <p className="mt-2 text-lg text-on-surface-variant dark:text-zinc-400">{t('timeline.t2Body')}</p>
          </div>
          <div className="group relative pl-24">
            <div className="absolute left-6 top-0 z-10 h-5 w-5 rounded-full bg-primary ring-8 ring-surface-container-low transition-transform group-hover:scale-125 dark:bg-violet-500 dark:ring-zinc-900" />
            <h4 className="text-xl font-bold text-primary dark:text-violet-400">{t('timeline.t3Title')}</h4>
            <p className="mt-2 text-lg text-on-surface-variant dark:text-zinc-400">{t('timeline.t3Body')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function LooksSection() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl space-y-24 px-8" id="looks">
      <div className="flex flex-col items-center gap-16 md:flex-row">
        <div className="flex-1 space-y-6">
          <h2 className="text-5xl font-bold tracking-tight dark:text-zinc-100">{t('looks.eyesTitle')}</h2>
          <p className="text-xl text-on-surface-variant dark:text-zinc-400">{t('looks.eyesBody')}</p>
          <div className="flex items-center gap-4">
            <div
              className="h-20 w-20 rounded-full shadow-lg ring-4 ring-surface dark:ring-zinc-700"
              style={{ backgroundColor: '#4477EE' }}
            />
            <div>
              <span className="text-sm font-bold uppercase text-on-surface-variant dark:text-zinc-400">
                {t('looks.sigLabel')}
              </span>
              <p className="text-lg font-bold dark:text-zinc-100">{t('looks.sigName')}</p>
            </div>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-4">
          <div className="rounded-xl bg-surface-container p-8 text-center dark:bg-zinc-800/90">
            <span className="mb-2 block text-4xl font-bold text-primary dark:text-violet-400">{t('looks.femaleRange')}</span>
            <span className="text-sm font-bold uppercase text-on-surface-variant dark:text-zinc-400">
              {t('looks.femaleLabel')}
            </span>
          </div>
          <div className="rounded-xl bg-surface-container p-8 text-center dark:bg-zinc-800/90">
            <span className="mb-2 block text-4xl font-bold text-primary dark:text-violet-400">{t('looks.maleRange')}</span>
            <span className="text-sm font-bold uppercase text-on-surface-variant dark:text-zinc-400">
              {t('looks.maleLabel')}
            </span>
          </div>
        </div>
      </div>
      <div className="space-y-8">
        <h3 className="text-center text-2xl font-bold dark:text-zinc-100">{t('looks.paletteTitle')}</h3>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-6">
          {coat.map((c) => (
            <div key={c.key} className="space-y-2 text-center">
              <div
                className="mx-auto aspect-square w-full rounded-full shadow-inner ring-4 ring-surface-container dark:ring-zinc-700"
                style={{ backgroundColor: c.hex }}
              />
              <span className="font-bold dark:text-zinc-200">{t(`looks.${c.key}`)}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="rounded-xl border-l-8 border-primary bg-surface-container p-8 dark:bg-zinc-800/90 dark:border-violet-500">
          <h4 className="mb-4 text-xl font-bold dark:text-zinc-100">{t('looks.colorpointTitle')}</h4>
          <p className="text-on-surface-variant dark:text-zinc-400">{t('looks.colorpointBody')}</p>
        </div>
        <div className="rounded-xl border-l-8 border-primary bg-surface-container p-8 dark:bg-zinc-800/90 dark:border-violet-500">
          <h4 className="mb-4 text-xl font-bold dark:text-zinc-100">{t('looks.mittedTitle')}</h4>
          <p className="text-on-surface-variant dark:text-zinc-400">{t('looks.mittedBody')}</p>
        </div>
        <div className="rounded-xl border-l-8 border-primary bg-surface-container p-8 dark:bg-zinc-800/90 dark:border-violet-500">
          <h4 className="mb-4 text-xl font-bold dark:text-zinc-100">{t('looks.bicolorTitle')}</h4>
          <p className="text-on-surface-variant dark:text-zinc-400">{t('looks.bicolorBody')}</p>
        </div>
      </div>
    </section>
  )
}

export function TemperamentSection() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-8">
      <div className="flex flex-col items-stretch overflow-hidden rounded-xl bg-primary text-on-primary shadow-2xl dark:bg-violet-900/90 md:flex-row">
        <div className="flex-1 space-y-8 p-12 lg:p-20">
          <h2 className="text-5xl font-bold leading-tight">{t('temperament.title')}</h2>
          <p className="text-xl leading-relaxed opacity-90">{t('temperament.body')}</p>
          <div className="flex items-start gap-4 rounded-lg bg-white/10 p-6 dark:bg-black/20">
            <span className="material-symbols-outlined text-tertiary-container dark:text-violet-200">warning</span>
            <div>
              <span className="text-sm font-bold uppercase tracking-wide">{t('temperament.indoorTitle')}</span>
              <p className="mt-1 text-sm">{t('temperament.indoorBody')}</p>
            </div>
          </div>
        </div>
        <div className="flex w-full items-center justify-center bg-primary-dim p-12 dark:bg-violet-950/80 md:w-1/3">
          <div className="space-y-4 text-center">
            <span className="material-symbols-outlined text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              weekend
            </span>
            <h4 className="text-2xl font-bold uppercase tracking-widest">{t('temperament.laidBack')}</h4>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CareSection() {
  const { t } = useI18n()

  const items = [
    { icon: 'brush' as const, titleKey: 'care.groomingTitle', textKey: 'care.groomingBody' },
    { icon: 'restaurant' as const, titleKey: 'care.nutritionTitle', textKey: 'care.nutritionBody' },
    { icon: 'clean_hands' as const, titleKey: 'care.hygieneTitle', textKey: 'care.hygieneBody' },
    { icon: 'toys' as const, titleKey: 'care.enrichmentTitle', textKey: 'care.enrichmentBody' },
  ] as const

  return (
    <section className="mx-auto max-w-7xl space-y-16 px-8" id="care">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <h2 className="text-4xl font-bold dark:text-zinc-100">{t('care.title')}</h2>
        <p className="text-on-surface-variant dark:text-zinc-400">{t('care.subtitle')}</p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.titleKey} className="space-y-4 rounded-lg bg-surface-container p-8 dark:bg-zinc-800/90">
            <span className="material-symbols-outlined text-3xl text-primary dark:text-violet-400">{item.icon}</span>
            <h4 className="text-xl font-bold dark:text-zinc-100">{t(item.titleKey)}</h4>
            <p className="text-sm text-on-surface-variant dark:text-zinc-400">{t(item.textKey)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function HealthSection() {
  const { t } = useI18n()

  return (
    <section className="bg-surface-container-low px-8 py-24 dark:bg-zinc-900/40" id="health">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        <div className="space-y-8">
          <h2 className="text-4xl font-bold dark:text-zinc-100">{t('health.title')}</h2>
          <p className="text-xl text-on-surface-variant dark:text-zinc-400">{t('health.subtitle')}</p>
          <div className="space-y-4 rounded-xl border border-outline-variant/10 bg-white p-8 shadow-sm dark:border-zinc-600/40 dark:bg-zinc-800/90">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-error dark:text-rose-400">ecg_heart</span>
              <h4 className="font-bold dark:text-zinc-100">{t('health.hcmTitle')}</h4>
            </div>
            <p className="text-on-surface-variant dark:text-zinc-400">{t('health.hcmBody')}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6">
          <div className="flex items-center gap-6 rounded-xl bg-surface-container p-6 dark:bg-zinc-800/90">
            <div className="text-3xl font-bold text-primary dark:text-violet-400">{t('health.statYears')}</div>
            <div className="font-medium text-on-surface-variant dark:text-zinc-400">{t('health.statYearsLabel')}</div>
          </div>
          <div className="flex items-center gap-6 rounded-xl bg-surface-container p-6 dark:bg-zinc-800/90">
            <div className="text-3xl font-bold text-primary dark:text-violet-400">{t('health.statAnnual')}</div>
            <div className="font-medium text-on-surface-variant dark:text-zinc-400">{t('health.statAnnualLabel')}</div>
          </div>
          <div className="flex items-center gap-6 rounded-xl bg-surface-container p-6 dark:bg-zinc-800/90">
            <div className="text-3xl font-bold text-primary dark:text-violet-400">{t('health.statTwice')}</div>
            <div className="font-medium text-on-surface-variant dark:text-zinc-400">{t('health.statTwiceLabel')}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SelfCheckSection() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-4xl px-8">
      <div className="space-y-8 rounded-xl border-2 border-primary-container bg-white p-10 shadow-xl dark:border-violet-600/50 dark:bg-zinc-800/95">
        <div className="text-center">
          <h2 className="text-3xl font-bold dark:text-zinc-100">{t('selfCheck.title')}</h2>
          <p className="mt-2 text-on-surface-variant dark:text-zinc-400">{t('selfCheck.subtitle')}</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary dark:text-violet-400">
              {t('selfCheck.prosTitle')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 dark:text-zinc-200">
                <span className="material-symbols-outlined text-sm text-green-500">check_circle</span>
                {t('selfCheck.pro1')}
              </li>
              <li className="flex items-center gap-3 dark:text-zinc-200">
                <span className="material-symbols-outlined text-sm text-green-500">check_circle</span>
                {t('selfCheck.pro2')}
              </li>
              <li className="flex items-center gap-3 dark:text-zinc-200">
                <span className="material-symbols-outlined text-sm text-green-500">check_circle</span>
                {t('selfCheck.pro3')}
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-error dark:text-rose-400">
              {t('selfCheck.consTitle')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 dark:text-zinc-200">
                <span className="material-symbols-outlined text-sm text-error dark:text-rose-400">cancel</span>
                {t('selfCheck.con1')}
              </li>
              <li className="flex items-center gap-3 dark:text-zinc-200">
                <span className="material-symbols-outlined text-sm text-error dark:text-rose-400">cancel</span>
                {t('selfCheck.con2')}
              </li>
              <li className="flex items-center gap-3 dark:text-zinc-200">
                <span className="material-symbols-outlined text-sm text-error dark:text-rose-400">cancel</span>
                {t('selfCheck.con3')}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AdoptionSection() {
  const { t } = useI18n()

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-8 lg:grid-cols-2">
      <div className="space-y-6">
        <h2 className="text-4xl font-bold dark:text-zinc-100">{t('adoption.title')}</h2>
        <p className="text-xl text-on-surface-variant dark:text-zinc-400">{t('adoption.subtitle')}</p>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary dark:bg-violet-600 dark:text-white">
              1
            </div>
            <p className="pt-1 dark:text-zinc-200">
              <b>{t('adoption.step1Bold')}</b> {t('adoption.step1')}
            </p>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary dark:bg-violet-600 dark:text-white">
              2
            </div>
            <p className="pt-1 dark:text-zinc-200">
              <b>{t('adoption.step2Bold')}</b> {t('adoption.step2')}
            </p>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary dark:bg-violet-600 dark:text-white">
              3
            </div>
            <p className="pt-1 dark:text-zinc-200">
              <b>{t('adoption.step3Bold')}</b> {t('adoption.step3')}
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center rounded-xl bg-tertiary-container/30 p-12 dark:bg-violet-950/40">
        <h3 className="mb-4 text-2xl font-bold dark:text-zinc-100">{t('adoption.checklistTitle')}</h3>
        <ul className="space-y-4 font-medium dark:text-zinc-200">
          <li className="flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary dark:text-violet-400">check</span>
            {t('adoption.check1')}
          </li>
          <li className="flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary dark:text-violet-400">check</span>
            {t('adoption.check2')}
          </li>
          <li className="flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary dark:text-violet-400">check</span>
            {t('adoption.check3')}
          </li>
          <li className="flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary dark:text-violet-400">check</span>
            {t('adoption.check4')}
          </li>
        </ul>
      </div>
    </section>
  )
}

export function FunSection() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl space-y-12 px-8">
      <h2 className="text-center text-4xl font-bold dark:text-zinc-100">{t('fun.title')}</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-4 rounded-xl bg-surface-container p-8 text-center dark:bg-zinc-800/90">
          <span className="material-symbols-outlined text-5xl text-primary dark:text-violet-400">lightbulb</span>
          <p className="font-medium italic dark:text-zinc-300">{t('fun.fact1')}</p>
        </div>
        <div className="space-y-4 rounded-xl bg-surface-container p-8 text-center dark:bg-zinc-800/90">
          <span className="material-symbols-outlined text-5xl text-primary dark:text-violet-400">schedule</span>
          <p className="font-medium italic dark:text-zinc-300">{t('fun.fact2')}</p>
        </div>
        <div className="space-y-4 rounded-xl bg-surface-container p-8 text-center dark:bg-zinc-800/90">
          <span className="material-symbols-outlined text-5xl text-primary dark:text-violet-400">water_drop</span>
          <p className="font-medium italic dark:text-zinc-300">{t('fun.fact3')}</p>
        </div>
      </div>
      <div className="mx-auto max-w-2xl rounded-xl border-t-4 border-primary bg-surface-container-highest p-12 text-center dark:border-violet-500 dark:bg-zinc-800/90">
        <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-primary dark:text-violet-400">
          {t('fun.tipLabel')}
        </span>
        <p className="text-2xl font-medium text-on-surface dark:text-zinc-100">{t('fun.tipBody')}</p>
        <div className="mt-8 flex justify-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary dark:bg-violet-400" />
          <div className="h-2 w-2 rounded-full bg-primary/20 dark:bg-violet-400/30" />
          <div className="h-2 w-2 rounded-full bg-primary/20 dark:bg-violet-400/30" />
        </div>
      </div>
    </section>
  )
}
