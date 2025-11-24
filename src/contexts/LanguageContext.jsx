import { createContext, useContext, useState, useEffect } from 'react'
import { getTranslations, getCurrentLang, setCurrentLang, t } from '../lib/i18n'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getCurrentLang())
  const [translations, setTranslations] = useState(null)

  useEffect(() => {
    loadTranslations()
  }, [])

  const loadTranslations = async () => {
    const trans = await getTranslations()
    setTranslations(trans)
  }

  const changeLanguage = (newLang) => {
    setLang(newLang)
    setCurrentLang(newLang)
  }

  const translate = (key) => t(key, lang)

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, translate, translations }}>
      {children}
    </LanguageContext.Provider>
  )
}

