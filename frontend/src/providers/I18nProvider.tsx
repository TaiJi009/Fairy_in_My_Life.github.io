/* eslint-disable react-refresh/only-export-components -- context + useI18n */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { catalog, lookup, type Locale } from '../i18n/catalog'

const STORAGE_KEY = 'frontend-locale'

function readInitialLocale(): Locale {
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    if (s === 'en' || s === 'zh') return s
  } catch {
    /* ignore */
  }
  return 'en'
}

const I18nContext = createContext<{
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string) => string
} | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
    try {
      localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      /* ignore */
    }
    const title = lookup(catalog[locale], 'meta.title')
    if (title) document.title = title
  }, [locale])

  const setLocale = useCallback((l: Locale) => setLocaleState(l), [])

  const t = useCallback(
    (key: string) => {
      const primary = lookup(catalog[locale], key)
      if (primary) return primary
      const fallback = lookup(catalog.en, key)
      return fallback ?? key
    },
    [locale],
  )

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}

export type { Locale }
