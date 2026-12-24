/**
 * Langue des pages, côté serveur. Le script de langue d'index.html lit le cookie posé ici.
 * - ?lang= dans l'URL : le choix est gardé un an. Posé par le serveur, car Safari efface au bout de
 *   7 jours un cookie écrit en JS.
 * - Première visite hors des pays francophones : anglais, sans changer l'URL. Cookie de session :
 *   un francophone en voyage retrouve le français chez lui.
 */

// Codes ISO des pays où le français est langue officielle ou courante, outre-mer compris
const FRANCOPHONE = new Set(
  (
    'FR GP MQ GF RE YT PM BL MF WF PF NC TF BE CH LU MC AD ' +
    'BJ BF BI CM CF TD KM CG CD CI DJ GQ GA GN MG ML NE RW SN SC TG HT VU DZ MA TN MR'
  ).split(' ')
)

const YEAR_MS = 365 * 24 * 60 * 60 * 1000

interface Context {
  geo: { country?: { code?: string }; subdivision?: { code?: string } }
  cookies: {
    get(name: string): string | undefined
    set(cookie: { name: string; value: string; path: string; expires?: number }): void
  }
  next(): Promise<Response>
}

export default async function pageLang(request: Request, context: Context) {
  const { geo, cookies } = context
  // Googlebot visite depuis les États-Unis et doit voir la version française : ni pays ni cookie
  // pour les robots
  const isBrowser = request.headers.get('netlify-agent-category')?.startsWith('browser')
  const asked = /[?&]lang=(fr|en)\b/.exec(new URL(request.url).search)?.[1]

  if (asked) {
    if (isBrowser) {
      cookies.set({ name: 'lang', value: asked, path: '/', expires: Date.now() + YEAR_MS })
    }
    const response = await context.next()
    return asked === 'en' ? withEnglishCanonical(response) : response
  }
  if (!isBrowser || cookies.get('lang')) return

  const country = geo.country?.code
  // Canada : le Québec seulement
  const francophone =
    !country || FRANCOPHONE.has(country) || (country === 'CA' && geo.subdivision?.code === 'QC')
  if (francophone) return

  cookies.set({ name: 'lang', value: 'en', path: '/' })
  return context.next()
}

// Le HTML du build porte la canonical française. Google déconseille de la changer en JS : il
// prendrait la page anglaise pour un doublon de la française
async function withEnglishCanonical(response: Response) {
  const html = await response.text()
  return new Response(
    html.replace(/(<link rel="canonical" href="[^"?]+)"/, '$1?lang=en"'),
    response
  )
}

// Pages seulement (accept). GET : le formulaire de contact est envoyé en POST sur /.
// bypass : en cas d'erreur, la page s'affiche sans détection au lieu d'une page d'erreur Netlify
export const config = {
  path: '/*',
  method: 'GET',
  header: { accept: 'text/html' },
  onError: 'bypass',
}
