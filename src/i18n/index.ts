import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './en.json'
import de from './de.json'
import frr from './frr.json'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    de: { translation: de },
    frr: { translation: frr },
  },
  lng: 'frr',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: true,
  },
})

export default i18n
