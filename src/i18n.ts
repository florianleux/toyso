import { createI18n } from 'vue-i18n'
import en from './locales/en'
import fr from './locales/fr'

export type Lang = 'fr' | 'en'

// Le script en ligne d'index.html a déjà choisi la langue. Elle ne change qu'en rechargeant la
// page : le bouton du Header est un lien, donc t() peut être lu une seule fois, même hors composant.
// Pas de document pendant le pré-rendu, qui écrit les pages en français
export const lang: Lang =
  !import.meta.env.SSR && document.documentElement.lang === 'en' ? 'en' : 'fr'

export const { t } = createI18n({ legacy: false, locale: lang, messages: { fr, en } }).global
