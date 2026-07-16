import { createContext, useContext } from 'react'
import { ui } from './ui'

export type Lang = 'en' | 'ja'
export type Loc = { en: string; ja: string }
export type LocList = { en: string[]; ja: string[] }

export interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const LangContext = createContext<LangContextValue>({
  lang: 'ja',
  setLang: () => {},
})

export function useLang(): LangContextValue {
  return useContext(LangContext)
}

export interface I18n {
  lang: Lang
  setLang: (lang: Lang) => void
  /** UI string by key from the ui dictionary. */
  t: (key: keyof typeof ui) => string
  /** Resolve a bilingual value for the current language. */
  L: (value: Loc) => string
  /** Resolve a bilingual list for the current language. */
  LL: (value: LocList) => string[]
}

export function useI18n(): I18n {
  const { lang, setLang } = useLang()
  return {
    lang,
    setLang,
    t: (key) => ui[key]?.[lang] ?? String(key),
    L: (value) => value[lang],
    LL: (value) => value[lang],
  }
}
