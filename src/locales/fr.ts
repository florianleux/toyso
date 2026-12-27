// Textes du site. Un lien s'écrit [libellé](cible), voir RichText.vue. {title}, {n} : valeurs passées
// à t(). « @ », « { », « } » et « | » sont réservés par vue-i18n : écrire {'@'}.
// Les titres et descriptions des œuvres sont dans constants/images.ts
export default {
  header: {
    skip: 'Aller au contenu',
    nav: 'Menu principal',
    logo: 'Logo toyso',
    contact: 'Contactez-moi',
    dark: 'Activer le mode sombre',
    light: 'Activer le mode clair',
  },
  link: {
    // Nom des liens externes, lu par un lecteur d'écran
    newTab: '{label} (nouvel onglet)',
  },
  breadcrumb: {
    nav: "Fil d'Ariane",
    contact: 'Contact',
    art: 'Art',
    illustrations: 'Illustrations',
    traditional: 'Dessin traditionnel',
    detail: 'Detail',
    animations: 'Animations',
    all: 'Tout',
    epopee: 'Épopée temporelle',
    studies: "Planches d'études",
    characters: 'Personnages',
    sketchbooks: 'Carnets',
    sketchbook: 'Carnet',
    dev: 'Dev',
    keynotes: 'Keynotes',
  },
  alt: {
    // Étapes d'une illustration, page détail
    sketch: 'Croquis : {description}',
    inking: 'Encrage : {description}',
    timelapse: 'Timelapse : {description}',
    sketchbookNumber: 'n°{n}',
    sketchbook: 'Couverture du carnet de croquis {name} - Florian Leux (Toyso)',
  },
  home: {
    hello: "Bienvenue! Je m'appelle",
    alias: 'mais je suis aussi connu sous le nom de',
    jobs: 'Je suis [développeur web](dev) et [illustrateur](art)',
    cta: "Vous avez un projet en tête ?\nN'hésitez pas à [me contacter](contact)",
    metaTitle: 'Développeur frontend & illustrateur, Bordeaux',
    metaDescription:
      'Développeur web frontend senior et illustrateur freelance à Bordeaux. Sites web modernes et illustrations pour livres, jeux de société et projets créatifs.',
    metaKeywords:
      'florian leux, toyso, développeur web bordeaux, développeur frontend bordeaux, dev web bordeaux, illustrateur bordeaux, freelance bordeaux, direction artistique, vue.js développeur',
  },
  contact: {
    kicker: 'vous avez un projet en tête ?',
    heading: 'contactez-moi',
    dev: 'Je crée des sites web modernes avec Vue.js et Nuxt',
    devList:
      'Applications web, sites vitrines, direction technique frontend, design systems, web design.',
    art: 'Je réalise des illustrations numériques pour vos projets créatifs.',
    artList:
      'Illustrations de livres, jeux de société, jeux vidéos, character design, direction artistique.',
    both: 'Et bien entendu, je peux combiner mes deux métiers pour un projet complet!',
    sent: 'Message envoyé !',
    thanks: 'Merci pour votre message. Je vous répondrai dans les plus brefs délais.',
    required: 'champ obligatoire',
    name: 'Nom',
    namePlaceholder: 'Votre nom',
    email: 'Email',
    emailPlaceholder: "votre{'@'}email.com",
    subject: 'Sujet',
    subjectPlaceholder: 'Sélectionnez un sujet',
    subjectDev: 'Développement Web',
    subjectIllustration: 'Illustration / Direction Artistique',
    subjectBoth: 'Les deux (Dev + Illustration)',
    subjectOther: 'Autre',
    message: 'Message',
    messagePlaceholder: 'Décrivez votre projet...',
    send: 'ENVOYER',
    sending: 'ENVOI EN COURS...',
    error: 'Une erreur est survenue. Veuillez réessayer.',
    metaTitle: 'Contact – dev & illustration freelance',
    metaDescription:
      "Contactez Florian Leux (Toyso) pour vos projets de développement web ou d'illustration. Freelance basé à Bordeaux, disponible en remote.",
    metaKeywords:
      'contact florian leux, contact toyso, devis développeur bordeaux, devis illustrateur bordeaux, freelance bordeaux contact',
  },
  notFound: {
    kicker: 'Oups!',
    heading: 'page introuvable',
    body: "La page que vous recherchez n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
    art: 'Voir mes illustrations',
    dev: 'Mes projets dev',
    metaTitle: 'Page introuvable',
    metaDescription: "La page que vous recherchez n'existe pas.",
  },
  art: {
    kicker: 'je suis',
    heading: 'illustrateur freelance à Bordeaux',
    intro:
      "Je m'appelle Florian Leux, mais je suis aussi connu sous le nom de Toyso. Je réalise des [illustrations](illustrations) pour des univers très différents : jeux de société, livres et jeux vidéo, mais aussi YouTube, Twitch et le web. Je dessine aussi bien sur papier qu'en numérique, à Bordeaux ou à distance.",
    gamesHeading: 'je peux illustrer des jeux et des livres...',
    games:
      "J'ai illustré un projet de jeu de société, ainsi qu'un jeu vidéo web que j'ai moi-même conçu et développé. Je propose également mes services pour l'illustration de livres.",
    charactersHeading: '...concevoir des personnages...',
    characters:
      "J'invente des [personnages](characters) dans des styles variés. Vous croiserez par exemple un forgeron, un robot pirate et une pieuvre à la fête de la bière.",
    toolsHeading: '...dessiner sur papier ou sur tablette...',
    tools:
      "En numérique, je travaille sur Procreate. En [dessin traditionnel](traditional-drawings), j'utilise des feutres à alcool et de l'encre, comme pour mes animaux samouraïs. Je remplis aussi des [carnets de croquis](sketchbooks), que vous pouvez feuilleter en ligne.",
    webHeading: '...et créer pour YouTube, Twitch et le web\u00a0!',
    web: "Pour [Emilien](emilien), champion des 12 Coups de midi devenu streamer, j'ai créé des vignettes YouTube, des écrans d'attente Twitch et la mascotte de son site de quiz, [La Table des Savoirs](la-table-des-savoirs). J'ai également illustré un passage de L'épopée temporelle, la saga audio du youtubeur [Cyprien](epopee-temporelle).",
    cta: "Vous avez un projet en tête ?\nN'hésitez pas à [me contacter](contact)",
    more: "Vous pouvez aussi parcourir mes [planches d'études](studies), mes [animations 2D](animations) ou [toutes mes créations](all) réunies au même endroit.",
    metaTitle: 'Illustrateur freelance à Bordeaux – portfolio',
    metaDescription:
      'Florian Leux (Toyso), illustrateur freelance à Bordeaux : jeux de société, livres, jeux vidéo, YouTube, Twitch et web, en numérique ou en traditionnel.',
    metaKeywords:
      'florian leux, toyso, illustrateur bordeaux, illustration digitale, illustration livre, illustration jeu de société, character design, direction artistique bordeaux',
  },
  all: {
    kicker: 'toutes mes',
    heading: 'créations',
    body: "Toute la production graphique présente sur mon site, en vrac !\nCela vous plait ? N'hésitez pas à [me contacter](contact) pour discuter de votre projet.",
    metaTitle: 'Toutes mes créations – portfolio complet',
    metaDescription:
      'Portfolio complet de Florian Leux (Toyso) : illustrations digitales, animations 2D et dessins traditionnels. Découvrez toutes mes créations en un seul endroit.',
    metaKeywords:
      'portfolio florian leux, toyso portfolio, créations toyso, illustrations animations dessins',
  },
  animations: {
    kicker: 'voici quelques essais en',
    heading: 'animation 2D',
    body: 'Chaque animation est dessinée frame par frame sur Procreate.',
    metaTitle: 'Animations 2D frame par frame',
    metaDescription:
      'Animations 2D frame par frame réalisées sur Procreate par Florian Leux (Toyso). Découvrez mes essais en animation digitale.',
    metaKeywords:
      'animation 2d, animation frame par frame, procreate animation, animation digitale, florian leux, toyso',
  },
  characters: {
    kicker: "j'aime créer des",
    heading: 'personnages',
    body: "Je dessine des personnages variés pour donner vie aux univers de mes projets.\nJ'aime aussi revisiter des personnages célèbres par le biais de fanart.",
    metaTitle: 'Character design',
    metaDescription:
      'Character design par Florian Leux (Toyso). Portfolio de personnages et character design.',
    metaKeywords:
      'character design, personnages, design de personnages, florian leux, toyso, procreate, dessin sur tablette',
  },
  character: {
    kicker: 'un personnage nommé',
    more: 'Vous pouvez en découvrir [un autre](next) ou revenir à la liste des [personnages](characters)',
    notFound: 'Personnage non trouvé',
    metaTitle: '{title} – character design',
    metaTitleNotFound: 'Character design',
    metaDescription:
      'Découvrez le character design "{title}" par Florian Leux (Toyso), illustrateur et character designer freelance.',
    metaDescriptionNotFound:
      'Character design et création de personnages par Florian Leux (Toyso).',
    metaKeywords:
      '{title}, création personnage, character design, florian leux, toyso, illustration digitale',
  },
  emilien: {
    kicker: "j'ai créé les visuels du streamer",
    channels:
      "J'ai réalisé les visuels des chaînes YouTube et [Twitch](twitch) d'Emilien, champion historique des 12 Coups de midi devenu streamer.",
    mascot:
      "J'ai aussi conçu la mascotte de [La Table des Savoirs](la-table-des-savoirs), son site de quiz décliné en émission mensuelle sur Twitch.",
    metaTitle: "Vignettes YouTube et écrans Twitch d'Emilien",
    metaDescription:
      "Direction artistique, vignettes YouTube et écrans d'attente Twitch créés par Florian Leux (Toyso) pour Emilien, champion des 12 Coups de midi devenu streamer.",
    metaKeywords:
      "emilien, émilien 12 coups de midi, streamer, twitch, youtube, vignette youtube, miniature youtube, écran d'attente twitch, direction artistique, la table des savoirs, zevent, florian leux, toyso",
  },
  epopee: {
    kicker: "j'ai collaboré avec le youtuber",
    middle: "pour illustrer un passage d'un épisode de sa saga audio",
    heading: "l'épopée temporelle",
    episode: '[Saison 2, épisode 6](episode)',
    alt: 'Trois personnages effarés devant une bombe à retardement, au milieu de tuyaux, de câbles et de cadrans',
    videoAlt: "Timelapse de l'illustration : le croquis, l'encrage, puis la mise en couleur",
    metaTitle: "L'épopée temporelle, pour Cyprien",
    metaDescription:
      "Illustration de Florian Leux (Toyso) pour l'épisode L'épopée temporelle de la saga audio Youtube de Cyprien.",
    metaKeywords:
      'illustration, épisode, épopée temporelle, saga audio, youtube, cyprien, florian leux, toyso',
  },
  illustrations: {
    kicker: 'voici une sélection de mes',
    heading: 'illustrations',
    body: 'Cliquez sur une illustration pour voir le détail de son processus de création.',
    metaTitle: 'Illustrations digitales',
    metaDescription:
      'Illustrations digitales de Florian Leux (Toyso) : character design, livres et jeux de société. Découvrez le processus de création de chaque illustration.',
    metaKeywords:
      'illustrations digitales, character design, illustration livre, illustration jeu de société, portfolio illustration, florian leux, toyso',
  },
  illustration: {
    kicker: 'les étapes de création de',
    more: 'Vous pouvez en découvrir [une autre](next) ou revenir à la liste des [illustrations](illustrations)',
    notFound: 'Illustration non trouvée',
    metaTitle: '{title} – illustration',
    metaTitleNotFound: 'Illustration',
    metaDescription:
      'Découvrez le processus de création complet de l\'illustration "{title}" par Florian Leux (Toyso) : du croquis au résultat final avec timelapse.',
    metaDescriptionNotFound:
      "Processus de création d'illustrations digitales par Florian Leux (Toyso).",
    metaKeywords:
      '{title}, processus création illustration, timelapse illustration, florian leux, toyso, illustration digitale',
  },
  tableDesSavoirs: {
    kicker: "j'ai conçu la mascotte de",
    body: "J'ai conçu la mascotte de La Table des Savoirs, le [site de quiz](site) d'Emilien, champion historique des 12 Coups de midi devenu streamer. Le site est aussi décliné en émission mensuelle sur Twitch.",
    metaTitle: "La Table des Savoirs, mascotte du quiz d'Emilien",
    metaDescription:
      'Mascotte du site de quiz La Table des Savoirs, créée par Florian Leux (Toyso) pour Emilien, champion des 12 Coups de midi devenu streamer.',
    metaKeywords:
      'la table des savoirs, latabledessavoirs, emilien, émilien 12 coups de midi, les 12 coups de midi, streamer, quiz, culture générale, mascotte, character design, florian leux, toyso',
  },
  sketchbooks: {
    kicker: "j'aime remplir des",
    heading: 'carnets',
    soon: 'Bientôt disponible',
    soonAlt: '{alt} (bientôt disponible)',
    metaTitle: 'Carnets de croquis',
    metaDescription: 'Carnets de croquis de Florian Leux (Toyso), à feuilleter page par page.',
    metaKeywords: 'carnets de croquis, sketchbook, croquis, dessin, florian leux, toyso',
  },
  sketchbook: {
    kicker: 'feuilletez le carnet',
    hint: "Cliquez sur le bord d'une page pour la tourner, ou utilisez les flèches du clavier",
    // Lus par un lecteur d'écran : le rôle du livre, puis la page à chaque changement
    role: 'livre à feuilleter',
    page: 'Page {n} sur {total}',
    // Affiché sur le livre au premier zoom
    pan: 'Glissez pour vous déplacer',
    more: 'Feuilletez [un autre carnet](next) ou revenez à la liste des [carnets](sketchbooks)',
    back: 'Revenez à la liste des [carnets](sketchbooks)',
    notFound: 'Carnet non trouvé',
    metaTitle: 'Carnet de croquis {name}',
    metaTitleNotFound: 'Carnet de croquis',
    metaDescription: 'Carnet de croquis feuilleté page par page, par Florian Leux (Toyso).',
    metaKeywords: 'carnet de croquis, sketchbook, dessin, florian leux, toyso',
  },
  studies: {
    kicker: "j'aime faire des",
    heading: "planches d'études",
    body: "Je choisis un thème au hasard et je dessine des variations sur ce sujet.\nCela me permet de m'exercer sur des sujets inédits et construire des réferences futures.",
    metaTitle: "Planches d'études",
    metaDescription: "Planches d'études par Florian Leux (Toyso). Portfolio de planches d'études.",
    metaKeywords:
      "planches d'études, dessin automatique, florian leux, toyso, procreate, dessin sur tablette",
  },
  study: {
    kicker: "une planche d'études sur",
    more: "Vous pouvez en découvrir [une autre](next) ou revenir à la liste des [planches d'études](studies)",
    notFound: "Planche d'études non trouvée",
    metaTitle: "{title} – planche d'études",
    metaTitleNotFound: "Planche d'études",
    metaDescription:
      'Planche d\'études "{title}" par Florian Leux (Toyso) : des variations dessinées sur un même thème, sur Procreate.',
    metaDescriptionNotFound:
      "Processus de création d'illustrations digitales par Florian Leux (Toyso).",
    metaKeywords:
      "{title}, processus création planche d'études, timelapse planche d'études, florian leux, toyso, planche d'études digitale",
  },
  traditional: {
    kicker: "j'ai longtemps pratiqué le",
    heading: 'dessin traditionnel',
    body: "J'utilise les feutres à alcools et l'encre.",
    metaTitle: 'Dessins traditionnels aux feutres à alcool',
    metaDescription:
      "Dessins traditionnels aux feutres à alcool et à l'encre par Florian Leux (Toyso). Portfolio de dessin traditionnel sur papier.",
    metaKeywords:
      'dessin traditionnel, feutres à alcool, encre, dessin papier, florian leux, toyso, copic markers',
  },
  dev: {
    kicker: 'je suis',
    heading: 'développeur web',
    job: "Je suis developpeur web depuis plus de 10 ans, mon activité principale est [Senior Frontend Engineer](linkedin) chez Back Market depuis 2022. En parallele, j'aime m'essayer à différents [projets](github), pour me former ou m'amuser.",
    stack:
      "Ma stack de prédilection : Vue.js et Nuxt, mais en 10 ans de carrière, j'ai travaillé avec beaucoup de technos différentes.",
    games:
      "J'ai imaginé, conçu et développé trois jeux vidéo pour navigateurs, [Ahoy!](ahoy), Facettes et [Iso-Potager](iso-potager). J'en développe en ce moment un quatrième, [La Haute Tour](la-haute-tour), un jeu de culture générale sous forme de RPG. Avec un collègue, j'ai aussi co-créé [Refurbished!](refurbished), un jeu coopératif en 3D.",
    app: "Avec mes enfants, j'ai conçu et développé Scrountch, une application Android familiale avec Flutter et Dart.",
    talks: "J'aime aussi concevoir et illustrer des [conférences techniques](keynotes) originales.",
    cta: "Vous avez un projet en tête ?\nN'hésitez pas à [me contacter](contact) pour en discuter.",
    metaTitle: 'Développeur frontend Vue.js & Nuxt, Bordeaux',
    metaDescription:
      "Développeur web frontend freelance spécialisé en Vue.js et Nuxt. Création d'applications web modernes, sites vitrines et direction technique. Basé à Bordeaux.",
    metaKeywords:
      'florian leux, développeur web bordeaux, développeur vue.js, développeur nuxt, frontend developer, développeur freelance bordeaux, typescript, tailwind css',
  },
  keynotes: {
    kicker: 'voici mes',
    heading: 'keynotes',
    intro: "J'aime aussi concevoir et illustrer des conférences techniques originales.",
    onceUponATime:
      'Une sur la stack frontend de Back Market, sous la forme d\'un livre de contes : ["Once upon a time in frontend"](once-upon-a-time-in-frontend).',
    lighthouse:
      'Une autre, interactive où le public décide du contenu au fur et à mesure, sur le score Lighthouse et les performances web, dans une thématique pirate : ["Let\'s build a Lighthouse"](lets-build-a-lighthouse).',
    metaTitle: 'Keynotes – conférences frontend',
    metaDescription:
      'Conférences techniques de Florian Leux : "Once upon a time in frontend" sur la stack Back Market et "Let\'s build a Lighthouse" sur les performances web.',
  },
  onceUponATime: {
    kicker: 'ma keynote',
    intro:
      "Une conférence illustrée sous la forme d'un livre de contes, sur la stack frontend de Back Market.",
    story:
      'Le public suit la quête du héros, un développeur backend, qui doit créer un "Backbutton". Pour cela il se pose des questions sur la stack frontend nécessaire, permettant un parallèle avec l\'architecture Back Market.',
    event:
      "Cette conférence a été présentée lors de l'édition 2025 de la BackCon, la convention technique interne annuelle de Back Market.",
    metaTitle: 'Once upon a time in frontend – keynote',
    metaDescription:
      "Conférence technique illustrée de Florian Leux sur la stack frontend de Back Market, présentée sous la forme d'un livre de contes.",
  },
  lighthouse: {
    kicker: 'ma keynote',
    intro:
      "Une conférence immersive et interactive sur le score Lighthouse et les performances web. Le public joue le role d'un équipage de pirates chargé d'améliorer le score Lighthouse de [BlackMarket](blackmarket), un site parodique de BackMarket au score Lighthouse catastrophique.",
    votes:
      "Pour cela il doivent pour chaque métrique composant le score Lighthouse, voter via une [application web de vote](vote) développée pour l'occasion quel patch ils veulent appliquer. En fonction du vote, le phare, allégorie du score lighthouse, se met à jour et les slides suivantes se concentrent sur le patch choisi.",
    unique:
      'Chaque occurence de cette présentation est unique, car le contenu des slides est directement déterminé par les 5 votes du public.',
    event:
      "Cette conférence a été présentée pour la première fois lors de l'édition 2026 de la BackCon, la convention technique interne annuelle de Back Market, en anglais devant un public de 75 personnes.",
    introDemoAlt:
      'Démo : le public répond à un sondage sur les performances web, puis les phares du score Lighthouse et le site BlackMarket défilent',
    votesDemoAlt:
      "Démo : vote entre « TTFB » et « The critical rendering path », 75 têtes de pirates se répartissent et l'option A gagne à 56 %",
    metaTitle: "Let's build a Lighthouse – keynote web perf",
    metaDescription:
      'Conférence interactive de Florian Leux sur le score Lighthouse et les performances web, dans une thématique pirate. Le public décide du contenu.',
  },
  hauteTour: {
    kicker: "à l'assaut de",
    intro:
      'Un [RPG de culture générale](game), où le joueur gravit une tour de 6 étages et plus de 6000 questions, entre coffres, sorts, inventaire et combats de boss.',
    multiplayer:
      "Un jeu multijoueur : chaque joueur rejoint l'une des deux guildes rivales, peut lancer des sorts sur ses alliés comme sur ses ennemis, et doit s'unir à sa guilde pour ouvrir les portes des boss.",
    credits: "Je l'ai imaginé, conçu, illustré et développé avec Nuxt.",
    alt: 'Écran titre : le logo doré « La Haute Tour » au milieu des nuages et un bouton « Connexion »',
    metaTitle: 'La Haute Tour – jeu de culture générale',
    metaDescription:
      'La Haute Tour, jeu web de culture générale imaginé, conçu, illustré et développé par Florian Leux avec Nuxt : 6 étages, des coffres, des sorts et des boss.',
  },
  ahoy: {
    kicker: "à l'abordage avec",
    intro:
      'Une [bataille navale pirate](game), où le joueur place sa flotte puis affronte tour à tour 5 capitaines ennemis.',
    opponents: 'Chaque adversaire a sa propre stratégie de tir et ses pouvoirs.',
    credits:
      "Je l'ai imaginé, conçu et développé avec Vue.js, un projet commencé en 2020 pour apprendre le framework.",
    alt: "Écran d'accueil « Ahoy ! » : un avis de recherche de pirate à 100 000 £ devant un port, et le formulaire de nouvelle partie",
    metaTitle: 'Ahoy! – bataille navale pirate',
    metaDescription:
      'Ahoy!, bataille navale au thème pirate imaginée, conçue et développée par Florian Leux avec Vue.js : 5 capitaines ennemis, chacun avec sa stratégie et ses pouvoirs.',
  },
  refurbished: {
    kicker: "à l'atelier de",
    intro:
      "Un [jeu coopératif en 3D](game), hommage à Overcooked dans l'univers de Back Market, où deux joueurs reconditionnent des téléphones à toute vitesse pour honorer les commandes.",
    team: "Je l'ai co-créé avec [Guillaume Amat](guillaume), un collègue, et développé avec Three.js. Il est pensé pour être joué à la manette, en conférence.",
    credits:
      "J'en ai fait la direction artistique, la 3D pour apprendre Blender, les illustrations, et j'ai participé au développement.",
    alt: "35 secondes de jeu : un cochon et un crocodile réparent les pièces d'un téléphone dans l'atelier, l'assemblent et le livrent",
    metaTitle: 'Refurbished! – jeu coopératif en 3D',
    metaDescription:
      'Refurbished!, jeu coopératif en 3D et hommage à Overcooked dans l’univers de Back Market, co-créé par Florian Leux et Guillaume Amat avec Three.js.',
  },
  isoPotager: {
    kicker: 'les pieds dans',
    intro:
      'Un [potager en 3D](game) à construire case par case, puis à regarder vivre au fil des saisons.',
    credits: "Je l'ai imaginé, conçu et développé avec Three.js.",
    alt: 'Le jeu bâtit un potager : le muret et la maison sortent de terre, puis les carrés, le chemin et les légumes',
    metaTitle: 'Iso-Potager – jeu de construction en 3D',
    metaDescription:
      'Iso-Potager, un potager en 3D à construire case par case dans le navigateur, imaginé, conçu et développé par Florian Leux avec Three.js.',
  },
  schema: {
    jobDev: 'Développeur Frontend Senior',
    jobArt: 'Illustrateur Freelance',
    webDevelopment: 'Développement Web',
    digitalIllustration: 'Illustration Digitale',
    artDirection: 'Direction Artistique',
    animation: 'Animation 2D',
    portfolioName: 'Portfolio Illustrations Toyso',
    portfolioDescription:
      "Collection d'illustrations digitales, animations et dessins traditionnels par Toyso (Florian Leux)",
  },
}
