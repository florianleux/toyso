/**
 * Toutes les URL publiques du site : le sitemap et le pré-rendu lisent cette liste.
 */
import { CHARACTERS, ILLUSTRATIONS, SKETCHBOOKS, STUDIES } from '../constants/images'
import { detailPaths } from '../utils/collection'

export const SITE_PATHS = [
  '/',
  '/contact',
  '/art',
  '/art/illustrations',
  '/art/animations',
  '/art/traditional-drawings',
  '/art/all',
  '/art/epopee-temporelle',
  '/art/la-table-des-savoirs',
  '/art/emilien',
  '/art/studies',
  '/art/characters',
  '/art/sketchbooks',
  '/dev',
  '/dev/keynotes',
  '/dev/keynotes/once-upon-a-time-in-frontend',
  '/dev/keynotes/lets-build-a-lighthouse',
  '/dev/la-haute-tour',
  '/dev/ahoy',
  '/dev/refurbished',
  ...[ILLUSTRATIONS, STUDIES, CHARACTERS, SKETCHBOOKS].flatMap(detailPaths),
]

// Pages dont le body est aussi écrit dans le HTML, lisible sans JS par Googlebot (ADR 0001).
// ponytail: /art seulement, une galerie mélangée au hasard changerait d'ordre au montage ;
// y ajouter une page quand son rendu est le même au build et dans le navigateur
export const STATIC_BODY_PATHS = ['/art']
