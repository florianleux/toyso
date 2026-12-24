// « Réduire les animations » dans les réglages du système. matchMedia n'existe pas au pré-rendu
export const prefersReducedMotion = () =>
  globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
