import { createContext, useContext, useEffect, useState } from 'react'
import { meta } from './data/ui.js'

// Texts in the data files are either a plain string (same in every language)
// or an object { en, uk }. t() picks the current language and falls back to English.
const LangContext = createContext(null)
const STORAGE_KEY = 'lang'
export const languages = ['en', 'uk']

const saved = () => {
  try {
    return languages.includes(localStorage.getItem(STORAGE_KEY)) ? localStorage.getItem(STORAGE_KEY) : 'en'
  } catch {
    return 'en'
  }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(saved)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = meta.title[lang]
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description[lang])
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Private mode: the choice just isn't remembered.
    }
  }, [lang])

  const t = (value) =>
    value && typeof value === 'object' && !Array.isArray(value) && 'en' in value ? (value[lang] ?? value.en) : value

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
