import type { Environment } from 'vitest/runtime'

// Pas de DOM, comme l'environnement node, mais les composants sont compilés pour le navigateur
export default {
  name: 'client-sans-dom',
  viteEnvironment: 'client',
  setup: () => ({ teardown() {} }),
} satisfies Environment
