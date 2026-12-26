import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import { canonicalUrl, DEFAULT_SHARE_IMAGE, SITE_URL, TITLE_SUFFIX } from '@/constants/site'
import { lang as pageLang, type Lang } from '@/i18n'

export interface PageMeta {
  // Titre court, sans le nom : le suffixe « | Florian Leux » est ajouté ici
  title: string
  description: string
  keywords?: string
  // Chemin depuis la racine du site (ex. /illustrations/abyss.webp), logo par défaut
  image?: string
  noindex?: boolean
}

type MetaTag = { name: string; content: string } | { property: string; content: string }
type LinkTag =
  | { rel: 'canonical'; href: string }
  | { rel: 'alternate'; hreflang: string; href: string }

interface PageHead {
  title: string
  meta: MetaTag[]
  link: LinkTag[]
}

/**
 * Balises SEO d'une page : og:*, twitter:image et canonical sont dérivés du titre,
 * de la description et du chemin, pour qu'ils ne puissent pas diverger.
 */
export function buildPageHead(page: PageMeta, path: string, lang: Lang = 'fr'): PageHead {
  const title = `${page.title}${TITLE_SUFFIX}`
  const meta: MetaTag[] = [{ name: 'description', content: page.description }]
  if (page.keywords) meta.push({ name: 'keywords', content: page.keywords })

  if (page.noindex) {
    meta.push({ name: 'robots', content: 'noindex, nofollow' })
    return { title, meta, link: [] }
  }

  const url = canonicalUrl(path, lang)
  const image = `${SITE_URL}${page.image ?? DEFAULT_SHARE_IMAGE}`
  meta.push(
    { property: 'og:locale', content: lang === 'en' ? 'en_US' : 'fr_FR' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: page.description },
    { property: 'og:image', content: image },
    { property: 'og:url', content: url },
    { name: 'twitter:image', content: image }
  )

  // Les robots reçoivent toujours le français sans ?lang= : ces liens leur donnent la page anglaise.
  // x-default (ni français ni anglais) : l'anglais, comme pour les visiteurs hors francophonie
  const english = canonicalUrl(path, 'en')
  return {
    title,
    meta,
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hreflang: 'fr', href: canonicalUrl(path) },
      { rel: 'alternate', hreflang: 'en', href: english },
      { rel: 'alternate', hreflang: 'x-default', href: english },
    ],
  }
}

export function usePageMeta(page: MaybeRefOrGetter<PageMeta>) {
  const route = useRoute()
  useHead(computed(() => buildPageHead(toValue(page), route.path, pageLang)))
}
