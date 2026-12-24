/**
 * Génère des alt texts SEO-optimisés pour les images du portfolio
 */
import { t } from '../i18n'

type ArtworkType =
  | 'illustration'
  | 'animation'
  | 'traditional'
  | 'sketch'
  | 'inking'
  | 'study'
  | 'character'

// Format : « [Titre] - [type] par Florian Leux (Toyso) - [contexte] »
export function artworkAlt(title: string, type: ArtworkType): string {
  const formattedTitle = title.charAt(0).toUpperCase() + title.slice(1)
  const signed = t('alt.by', { title: formattedTitle, type: t(`alt.type.${type}`) })
  return `${signed} - ${t(`alt.context.${type}`)}`
}
