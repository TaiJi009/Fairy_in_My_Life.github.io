import { useI18n } from '../../providers/I18nProvider'
import { useTheme } from '../../providers/ThemeProvider'

export function NavBar() {
  const { locale, setLocale, t } = useI18n()
  const { theme, toggleTheme } = useTheme()

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex w-full min-w-0 max-w-full items-center justify-between border-b border-violet-100/15 bg-white/70 px-4 py-4 shadow-sm backdrop-blur-xl sm:px-8 dark:border-violet-500/10 dark:bg-slate-900/70">
      <span className="font-headline text-xl font-bold tracking-tight text-violet-900 dark:text-violet-100">
        {t('nav.brand')}
      </span>
      <div className="hidden items-center gap-8 font-medium tracking-tight md:flex">
        <a
          className="border-b-2 border-violet-700 pb-1 font-bold text-violet-700 dark:border-violet-300 dark:text-violet-300"
          href="#about"
        >
          {t('nav.about')}
        </a>
        <a
          className="text-slate-600 transition-colors duration-300 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-300"
          href="#looks"
        >
          {t('nav.looks')}
        </a>
        <a
          className="text-slate-600 transition-colors duration-300 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-300"
          href="#care"
        >
          {t('nav.care')}
        </a>
        <a
          className="text-slate-600 transition-colors duration-300 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-300"
          href="#health"
        >
          {t('nav.health')}
        </a>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')}
          className="inline-flex h-9 min-w-[2.75rem] items-center justify-center rounded-full border border-violet-200/80 bg-white/90 px-3 text-sm font-bold text-violet-900 shadow-sm transition-all hover:scale-95 dark:border-violet-500/25 dark:bg-slate-800/90 dark:text-violet-100"
          aria-label={locale === 'en' ? t('a11y.switchToZh') : t('a11y.switchToEn')}
        >
          {locale === 'en' ? '中文' : 'EN'}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-200/80 bg-white/90 text-violet-900 shadow-sm transition-all hover:scale-95 dark:border-violet-500/25 dark:bg-slate-800/90 dark:text-violet-100"
          aria-label={theme === 'dark' ? t('a11y.toggleLight') : t('a11y.toggleDark')}
        >
          <span className="material-symbols-outlined text-[22px] leading-none">
            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
        <button
          type="button"
          className="rounded-full bg-primary px-6 py-2 text-sm font-bold text-on-primary transition-all duration-300 hover:scale-95"
        >
          {t('nav.adopt')}
        </button>
      </div>
    </nav>
  )
}
