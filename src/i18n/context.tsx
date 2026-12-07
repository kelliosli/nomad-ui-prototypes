import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en } from './en'
import { kk } from './kk'
import { ru, type Dict } from './ru'

export const LANGS = ['ru', 'kk', 'en'] as const
export type Lang = (typeof LANGS)[number]

const STORAGE_KEY = 'nomad.proto.lang'
const dictionaries: Record<Lang, Dict> = { ru, kk, en }

function readLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'ru' || stored === 'kk' || stored === 'en') return stored
  } catch {
    /* private mode */
  }
  return 'ru'
}

type I18nValue = {
  lang: Lang
  t: Dict
  setLang: (lang: Lang) => void
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)
  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }
  const t = dictionaries[lang]
  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang
    document.title = lang === 'en' ? 'Nomad prototypes' : lang === 'kk' ? 'Nomad прототиптері' : 'Nomad — прототипы'
  }, [lang, t.meta.htmlLang])
  const value = useMemo(() => ({ lang, t, setLang }), [lang, t])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n outside I18nProvider')
  return value
}

export function fill(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => (key in vars ? String(vars[key]) : `{${key}}`))
}
