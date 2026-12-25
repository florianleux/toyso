// Page d'enregistrement : posée par-dessus la page du carnet, le site n'est pas modifié.
// Appel : await reelPage('burger', '2016', 'I')
window.reelPage = async (name, year, part) => {
  const style = document.createElement('style')
  style.textContent = `
    html, body { scrollbar-gutter: auto !important; overflow: hidden !important }
    /* Quadrillage du site (style.css) deux fois plus serré, traits foncés pour rester visibles */
    html {
      background-image:
        linear-gradient(#d0d4d8 1.6px, transparent 1.6px),
        linear-gradient(to right, #dadde1 1.6px, var(--color-background) 1.6px) !important;
      background-size: 32px 32px !important;
      /* Une ligne verticale passe au centre de l'image (270 px) : reliure, textes et sceau sont dessus */
      background-position: 13.2px 0 !important;
    }
    /* Sans transition : celles du menu du site laisseraient le drapeau à l'image */
    body :not(#reel, #reel *) { visibility: hidden !important; transition: none !important }
    #reel { position: fixed; inset: 0; z-index: 50 }
    #reel .pose { position: absolute; left: 0; right: 0; top: 0; text-align: center }
    #reel .carnet { font-size: 26px; line-height: 1; letter-spacing: .12em; margin-right: -.12em }
    #reel .nom { font-size: 50px; line-height: 1; margin: 0 }
    #reel .partie, #reel .annee { font-size: 20px; line-height: 1; letter-spacing: .12em; margin-right: -.12em }
    /* Dessin du sceau : 176 px de haut sur les 200 de l'image, soit 64 px (deux interlignes) ici */
    #reel .sceau { display: block; width: 72.73px; height: auto; margin: 0 auto }
    #reel .toyso { font-size: 22px; line-height: 1 }
    #reel .cadre { position: absolute; left: 12px; right: 12px; top: 306px; height: 348px }
    #reel [role=group] {
      width: 100% !important; height: 100% !important; aspect-ratio: auto !important;
      translate: none !important; transform: none !important;
      filter: drop-shadow(0 3px 5px rgb(0 0 0 / .35)) drop-shadow(0 18px 26px rgb(0 0 0 / .45)) !important;
    }`
  document.head.append(style)
  const reel = document.createElement('div')
  reel.id = 'reel'
  reel.innerHTML = `
    <div class="pose carnet font-dm">CARNET</div>
    <h1 class="pose nom text-highlight font-gasoek lowercase"></h1>
    <div class="pose annee font-dm"></div>
    <div class="cadre"></div>
    <div class="pose partie font-dm"></div>
    <div class="pose"><img class="sceau" src="/sceau.webp" alt=""></div>
    <div class="pose toyso text-highlight font-gasoek">toyso</div>`
  reel.querySelector('.nom').textContent = name
  reel.querySelector('.partie').textContent = part ? `partie ${part}` : ''
  reel.querySelector('.annee').textContent = year
  reel.querySelector('.cadre').append(document.querySelector('[role=group]'))
  document.body.append(reel)
  await Promise.all([
    reel.querySelector('.sceau').decode(),
    ...[...reel.querySelectorAll('.pose')].map((el) => {
      const { fontSize, fontFamily } = getComputedStyle(el)
      return document.fonts.load(`${fontSize} ${fontFamily}`)
    }),
  ])

  // Taille du nom : le « u » remplit un interligne (32 px), quelle que soit la police
  const nom = reel.querySelector('.nom')
  const pen = document.createElement('canvas').getContext('2d')
  pen.font = `100px ${getComputedStyle(nom).fontFamily}`
  nom.style.fontSize = `${(32 * 100) / pen.measureText('u').actualBoundingBoxAscent}px`

  // Pose le bas de chaque élément sur une ligne horizontale du quadrillage (une tous les 32 px).
  // Texte : la ligne de base, mesurée avec un repère vide. Sceau : son bord dessiné, sans la marge
  // transparente de l'image
  const sit = (selector, line, margin = 0) => {
    const el = reel.querySelector(selector)
    const mark = document.createElement('span')
    mark.style.display = 'inline-block'
    if (el.tagName !== 'IMG') el.append(mark)
    const bottom = (el.tagName === 'IMG' ? el : mark).getBoundingClientRect().bottom
    mark.remove()
    el.style.translate = `0 ${line * 32 - bottom + margin}px`
  }
  sit('.carnet', 4)
  sit('.nom', 6)
  sit('.annee', 7)
  sit('.partie', 22) // deuxième ligne sous le carnet
  sit('.sceau', 27, 4)
  sit('.toyso', 28)
}
