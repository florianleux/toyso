import { useHead } from '@unhead/vue'
import { DEFAULT_SHARE_IMAGE, SITE_URL } from '@/constants/site'
import { t } from '@/i18n'

/**
 * Add structured data (JSON-LD) for a Person/Creator schema
 * This helps Google understand your dual identity as dev + illustrator
 */
export function usePersonSchema() {
  useHead({
    script: [
      {
        // Sans id, unhead garderait le script français écrit au build à côté du script anglais
        id: 'person-schema',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Florian Leux',
          alternateName: 'Toyso',
          url: SITE_URL,
          image: `${SITE_URL}${DEFAULT_SHARE_IMAGE}`,
          sameAs: [
            'https://github.com/florianleux',
            'https://www.linkedin.com/in/florian-leux-255b9384/',
            'https://www.instagram.com/toyso', // TODO: Vérifier l'URL exacte
          ],
          jobTitle: [t('schema.jobDev'), t('schema.jobArt')],
          worksFor: {
            '@type': 'Organization',
            name: 'Freelance',
          },
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Bordeaux',
            addressCountry: 'FR',
          },
          knowsAbout: [
            t('schema.webDevelopment'),
            'Vue.js',
            'Frontend Development',
            t('schema.digitalIllustration'),
            t('schema.artDirection'),
            'Character Design',
            t('schema.animation'),
          ],
        }),
      },
    ],
  })
}

/**
 * Add portfolio/collection structured data
 */
export function usePortfolioSchema() {
  useHead({
    script: [
      {
        id: 'portfolio-schema',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: t('schema.portfolioName'),
          description: t('schema.portfolioDescription'),
          url: `${SITE_URL}/art`,
          creator: {
            '@type': 'Person',
            name: 'Florian Leux',
            alternateName: 'Toyso',
          },
        }),
      },
    ],
  })
}
