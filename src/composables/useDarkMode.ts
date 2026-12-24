import { ref } from 'vue'
import { DARK_MODE_TRANSITION_MS } from '@/constants/animations'
import { prefersReducedMotion } from '@/utils/reducedMotion'

const DARK_CLASS = 'dark-mode'

// Le script en ligne d'index.html a déjà décidé du mode et posé la classe.
// Pas de document pendant le pré-rendu
const isDark = ref(!import.meta.env.SSR && document.documentElement.classList.contains(DARK_CLASS))
let isAnimating = false

export const useDarkMode = () => {
  // Le cercle part du bouton pour assombrir la page, et s'y referme pour l'éclaircir
  const toggleWithAnimation = (buttonElement: HTMLElement) => {
    if (isAnimating) return
    // « Réduire les animations » : pas de cercle à attendre (style.css)
    if (!prefersReducedMotion()) {
      isAnimating = true
      setTimeout(() => (isAnimating = false), DARK_MODE_TRANSITION_MS)
    }

    const overlay = document.querySelector<HTMLElement>('.dark-mode-overlay')!
    const button = buttonElement.getBoundingClientRect()
    const x = (button.left + button.width / 2) / overlay.offsetWidth
    const y = (button.top + button.height / 2) / overlay.offsetHeight

    // Centre déplacé sans transition (offsetWidth force le calcul du style) : seul le rayon s'anime
    overlay.style.transition = 'none'
    overlay.style.setProperty('--x', `${x * 100}%`)
    overlay.style.setProperty('--y', `${y * 100}%`)
    void overlay.offsetWidth
    overlay.style.transition = ''

    isDark.value = !isDark.value
    document.documentElement.classList.toggle(DARK_CLASS, isDark.value)
    localStorage.setItem('darkMode', String(isDark.value))
  }

  return {
    isDark,
    toggleWithAnimation,
  }
}
