import React, { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('nakshatra_lang')
      return saved === 'hi' ? 'hi' : 'en'
    } catch (e) {
      return 'en'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('nakshatra_lang', lang)
    } catch (e) {
      // Ignore localStorage restrictions
    }
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'hi' : 'en'))
  }

  const setLang = (newLang) => {
    if (newLang === 'en' || newLang === 'hi') {
      setLangState(newLang)
    }
  }

  // Helper to safely get localized string
  const t = (obj) => {
    if (!obj) return ''
    if (typeof obj === 'string') return obj
    return obj[lang] || obj.en || ''
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

