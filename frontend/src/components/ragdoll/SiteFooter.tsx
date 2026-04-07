import { useI18n } from '../../providers/I18nProvider'

export function SiteFooter() {
  const { t } = useI18n()

  return (
    <footer className="flex w-full flex-col items-center justify-between gap-6 bg-slate-50 px-8 py-12 dark:bg-zinc-950 md:flex-row">
      <div className="text-center md:text-left">
        <span className="font-headline text-xl font-bold text-violet-900 dark:text-violet-100">{t('nav.brand')}</span>
        <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">{t('footer.disclaimer')}</p>
      </div>
      <div className="flex gap-8 text-sm font-medium">
        <a className="text-slate-500 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-300" href="#">
          {t('footer.terms')}
        </a>
        <a className="text-slate-500 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-300" href="#">
          {t('footer.privacy')}
        </a>
        <a className="text-slate-500 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-300" href="#">
          {t('footer.resources')}
        </a>
      </div>
      <div className="text-sm text-slate-500 dark:text-zinc-400">{t('footer.copyright')}</div>
    </footer>
  )
}
