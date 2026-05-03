'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import type { Lang } from '@/lib/i18n'

type LanguageContextType = { lang: Lang; toggle: () => void }

const LanguageContext = createContext<LanguageContextType>({ lang: 'en', toggle: () => {} })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  return (
    <LanguageContext.Provider value={{ lang, toggle: () => setLang(l => (l === 'en' ? 'zh' : 'en')) }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
