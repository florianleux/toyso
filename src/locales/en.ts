import type fr from './fr'

// Mêmes clés que fr.ts : vérifié par type-check
const en: typeof fr = {
  header: {
    skip: 'Skip to content',
    nav: 'Main menu',
    logo: 'Toyso logo',
    contact: 'Contact me',
    dark: 'Switch to dark mode',
    light: 'Switch to light mode',
  },
  link: {
    newTab: '{label} (new tab)',
  },
  breadcrumb: {
    nav: 'Breadcrumb',
    contact: 'Contact',
    art: 'Art',
    illustrations: 'Illustrations',
    traditional: 'Traditional drawing',
    detail: 'Detail',
    animations: 'Animations',
    all: 'All',
    epopee: 'Épopée temporelle',
    studies: 'Studies',
    characters: 'Characters',
    sketchbooks: 'Sketchbooks',
    sketchbook: 'Sketchbook',
    dev: 'Dev',
    keynotes: 'Talks',
  },
  alt: {
    sketch: 'Sketch: {description}',
    inking: 'Inking: {description}',
    timelapse: 'Timelapse: {description}',
    sketchbookNumber: 'no. {n}',
    sketchbook: 'Cover of sketchbook {name} - Florian Leux (Toyso)',
  },
  home: {
    hello: 'Hi! My name is',
    alias: 'but I also go by',
    jobs: "I'm a [web developer](dev) and an [illustrator](art)",
    cta: 'Got a project in mind?\n[Get in touch](contact)',
    metaTitle: 'Frontend developer & illustrator, Bordeaux',
    metaDescription:
      'Senior frontend developer and freelance illustrator in Bordeaux, France. Modern websites, and illustrations for books, board games and creative projects.',
    metaKeywords:
      'florian leux, toyso, web developer bordeaux, frontend developer bordeaux, illustrator bordeaux, freelance bordeaux, art direction, vue.js developer',
  },
  contact: {
    kicker: 'got a project in mind?',
    heading: 'contact me',
    dev: 'I build modern websites with Vue.js and Nuxt.',
    devList: 'Web apps, brochure sites, frontend tech lead work, design systems, web design.',
    art: 'I draw digital illustrations for creative projects.',
    artList: 'Books, board games, video games, character design, art direction.',
    both: 'And of course, I can do both jobs on the same project!',
    sent: 'Message sent!',
    thanks: "Thanks for your message. I'll get back to you as soon as I can.",
    required: 'required field',
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: "your{'@'}email.com",
    subject: 'Subject',
    subjectPlaceholder: 'Select a subject',
    subjectDev: 'Web development',
    subjectIllustration: 'Illustration / Art direction',
    subjectBoth: 'Both (dev + illustration)',
    subjectOther: 'Other',
    message: 'Message',
    messagePlaceholder: 'Tell me about your project...',
    send: 'SEND',
    sending: 'SENDING...',
    error: 'Something went wrong. Please try again.',
    metaTitle: 'Contact, freelance dev & illustration',
    metaDescription:
      'Contact Florian Leux (Toyso) about a web development or illustration project. Freelancer based in Bordeaux, France, available remotely.',
    metaKeywords:
      'contact florian leux, contact toyso, hire web developer bordeaux, hire illustrator bordeaux, freelance bordeaux',
  },
  notFound: {
    kicker: 'Oops!',
    heading: 'page not found',
    body: "The page you're looking for doesn't exist or has moved.",
    home: 'Back to the home page',
    art: 'See my illustrations',
    dev: 'My dev projects',
    metaTitle: 'Page not found',
    metaDescription: "The page you're looking for doesn't exist.",
  },
  art: {
    kicker: "I'm a",
    heading: 'freelance illustrator in Bordeaux',
    intro:
      'My name is Florian Leux, but I also go by Toyso. I draw [illustrations](illustrations) for all sorts of worlds: board games, books and video games, and also YouTube, Twitch and the web. I draw both on paper and digitally, in Bordeaux or remotely.',
    gamesHeading: 'I can illustrate games and books...',
    games:
      "I've illustrated a board game project, and a browser game that I designed and developed myself. I'm also available for book illustration.",
    charactersHeading: '...design characters...',
    characters:
      "I make up [characters](characters) in all kinds of styles. You'll run into a blacksmith, a pirate robot and an octopus at Oktoberfest, for example.",
    toolsHeading: '...draw on paper or on a tablet...',
    tools:
      'For digital work, I use Procreate. For [traditional drawing](traditional-drawings), I use alcohol markers and ink, as in my samurai animals. I also fill [sketchbooks](sketchbooks), and you can flip through them online.',
    webHeading: '...and draw for YouTube, Twitch and the web!',
    web: 'For [Emilien](emilien), a champion of the French TV quiz show Les 12 Coups de midi who became a streamer, I made YouTube thumbnails, "starting soon" screens for Twitch and the mascot of the quiz website [La Table des Savoirs](la-table-des-savoirs). I also illustrated a scene from L\'épopée temporelle, the audio series by the French YouTuber [Cyprien](epopee-temporelle).',
    cta: 'Got a project in mind?\n[Get in touch](contact)',
    more: 'You can also browse my [studies](studies), my [2D animations](animations) or [all my work](all) in one place.',
    metaTitle: 'Freelance illustrator in Bordeaux, portfolio',
    metaDescription:
      'Florian Leux (Toyso), freelance illustrator in Bordeaux, France: board games, books, video games, YouTube, Twitch and web, digital or traditional.',
    metaKeywords:
      'florian leux, toyso, illustrator bordeaux, french illustrator, digital illustration, book illustration, board game illustration, character design, art direction',
  },
  all: {
    kicker: 'all my',
    heading: 'work',
    body: 'All the drawings and animations on my site, in no particular order!\nLike what you see? [Get in touch](contact) to talk about your project.',
    metaTitle: 'All my work, full portfolio',
    metaDescription:
      'The full portfolio of Florian Leux (Toyso): digital illustrations, 2D animations and traditional drawings, all on one page.',
    metaKeywords:
      'florian leux portfolio, toyso portfolio, toyso art, illustrations animations drawings',
  },
  animations: {
    kicker: 'here are a few attempts at',
    heading: '2D animation',
    body: 'I draw every animation frame by frame in Procreate.',
    metaTitle: 'Frame-by-frame 2D animations',
    metaDescription:
      'Frame-by-frame 2D animations made in Procreate by Florian Leux (Toyso). A few of my attempts at digital animation.',
    metaKeywords:
      '2d animation, frame by frame animation, procreate animation, digital animation, florian leux, toyso',
  },
  characters: {
    kicker: 'I like creating',
    heading: 'characters',
    body: 'I draw all kinds of characters to populate the worlds of my projects.\nI also like drawing fan art of famous characters, my way.',
    metaTitle: 'Character design',
    metaDescription: 'Character design by Florian Leux (Toyso). Portfolio of characters.',
    metaKeywords: 'character design, characters, florian leux, toyso, procreate, digital drawing',
  },
  character: {
    kicker: 'a character named',
    more: 'See [another one](next) or go back to the [characters](characters)',
    notFound: 'Character not found',
    metaTitle: '{title}, character design',
    metaTitleNotFound: 'Character design',
    metaDescription:
      '"{title}", a character by Florian Leux (Toyso), freelance illustrator and character designer.',
    metaDescriptionNotFound: 'Character design by Florian Leux (Toyso).',
    metaKeywords:
      '{title}, character creation, character design, florian leux, toyso, digital illustration',
  },
  emilien: {
    kicker: 'I made the artwork for the streamer',
    channels:
      'I made the artwork for the YouTube and [Twitch](twitch) channels of Emilien, the record-breaking champion of the French TV quiz show Les 12 Coups de midi who became a streamer.',
    mascot:
      "I also designed the mascot of [La Table des Savoirs](la-table-des-savoirs), Emilien's quiz website, which has a monthly show on Twitch.",
    metaTitle: 'YouTube thumbnails and Twitch screens for Emilien',
    metaDescription:
      'Art direction, YouTube thumbnails and "starting soon" Twitch screens by Florian Leux (Toyso) for Emilien, French TV quiz champion and streamer.',
    metaKeywords:
      'emilien, les 12 coups de midi, streamer, twitch, youtube, youtube thumbnail, twitch starting soon screen, art direction, la table des savoirs, zevent, florian leux, toyso',
  },
  epopee: {
    kicker: 'I worked with the French YouTuber',
    middle: 'to illustrate a scene from an episode of the audio series',
    heading: "l'épopée temporelle",
    episode: '[Season 2, episode 6](episode)',
    alt: 'Three terrified characters in front of a time bomb, surrounded by pipes, cables and dials',
    videoAlt: 'Timelapse of the illustration: the sketch, the inking, then the colouring',
    metaTitle: "L'épopée temporelle, for Cyprien",
    metaDescription:
      "Illustration by Florian Leux (Toyso) for an episode of L'épopée temporelle, the YouTube audio series by Cyprien.",
    metaKeywords:
      'illustration, episode, epopée temporelle, audio series, youtube, cyprien, florian leux, toyso',
  },
  illustrations: {
    kicker: 'here is a selection of my',
    heading: 'illustrations',
    body: 'Click an illustration to see how I made it, step by step.',
    metaTitle: 'Digital illustrations',
    metaDescription:
      'Digital illustrations by Florian Leux (Toyso): character design, books and board games. See how each illustration was made.',
    metaKeywords:
      'digital illustrations, character design, book illustration, board game illustration, illustration portfolio, florian leux, toyso',
  },
  illustration: {
    kicker: 'the making of',
    more: 'See [another one](next) or go back to the [illustrations](illustrations)',
    notFound: 'Illustration not found',
    metaTitle: '{title}, illustration',
    metaTitleNotFound: 'Illustration',
    metaDescription:
      'How Florian Leux (Toyso) made the illustration "{title}", from the first sketch to the final image, with a timelapse.',
    metaDescriptionNotFound: 'How Florian Leux (Toyso) makes digital illustrations.',
    metaKeywords:
      '{title}, illustration process, illustration timelapse, florian leux, toyso, digital illustration',
  },
  tableDesSavoirs: {
    kicker: 'I designed the mascot of',
    body: 'I designed the mascot of La Table des Savoirs, the [quiz website](site) of Emilien, the record-breaking champion of the French TV quiz show Les 12 Coups de midi who became a streamer. The site also has a monthly show on Twitch.',
    metaTitle: "La Table des Savoirs, mascot of Emilien's quiz",
    metaDescription:
      'Mascot of the French quiz website La Table des Savoirs, designed by Florian Leux (Toyso) for the streamer and TV quiz champion Emilien.',
    metaKeywords:
      'la table des savoirs, latabledessavoirs, emilien, les 12 coups de midi, streamer, quiz, trivia, mascot, character design, florian leux, toyso',
  },
  sketchbooks: {
    kicker: 'I like filling',
    heading: 'sketchbooks',
    soon: 'Coming soon',
    soonAlt: '{alt} (coming soon)',
    metaTitle: 'Sketchbooks',
    metaDescription: 'The sketchbooks of Florian Leux (Toyso), to flip through page by page.',
    metaKeywords: 'sketchbooks, sketchbook tour, sketches, drawing, florian leux, toyso',
  },
  sketchbook: {
    kicker: 'flip through the sketchbook',
    hint: 'Click the edge of a page to turn it, or use the arrow keys',
    role: 'flipbook',
    page: 'Page {n} of {total}',
    pan: 'Drag to move',
    more: 'Flip through [another sketchbook](next) or go back to the [sketchbooks](sketchbooks)',
    back: 'Go back to the [sketchbooks](sketchbooks)',
    notFound: 'Sketchbook not found',
    metaTitle: 'Sketchbook {name}',
    metaTitleNotFound: 'Sketchbook',
    metaDescription: 'A sketchbook by Florian Leux (Toyso), to flip through page by page.',
    metaKeywords: 'sketchbook, sketchbook tour, drawing, florian leux, toyso',
  },
  studies: {
    kicker: 'I like drawing',
    heading: 'studies',
    body: "I pick a theme at random and draw variations on it.\nIt lets me practice subjects I've never drawn and gives me references for later.",
    metaTitle: 'Studies',
    metaDescription:
      'Studies by Florian Leux (Toyso): each page is a set of variations on one theme.',
    metaKeywords: 'studies, drawing studies, florian leux, toyso, procreate, digital drawing',
  },
  study: {
    kicker: 'a page of studies on',
    more: 'See [another one](next) or go back to the [studies](studies)',
    notFound: 'Page of studies not found',
    metaTitle: '{title}, page of studies',
    metaTitleNotFound: 'Page of studies',
    metaDescription:
      'Page of studies "{title}" by Florian Leux (Toyso): variations on one theme, drawn in Procreate.',
    metaDescriptionNotFound: 'How Florian Leux (Toyso) makes digital illustrations.',
    metaKeywords: '{title}, drawing studies, page of studies, florian leux, toyso, digital drawing',
  },
  traditional: {
    kicker: 'I spent years doing',
    heading: 'traditional drawing',
    body: 'I use alcohol markers and ink.',
    metaTitle: 'Traditional drawings in alcohol markers',
    metaDescription:
      'Traditional drawings in alcohol markers and ink by Florian Leux (Toyso). Portfolio of drawings on paper.',
    metaKeywords:
      'traditional drawing, alcohol markers, ink, drawing on paper, florian leux, toyso, copic markers',
  },
  dev: {
    kicker: "I'm a",
    heading: 'web developer',
    job: "I've been a web developer for more than 10 years. My main job, since 2022, is [Senior Frontend Engineer](linkedin) at Back Market. On the side, I like trying out different [projects](github), to learn or just for fun.",
    stack:
      "My favorite stack is Vue.js and Nuxt, but in 10 years I've worked with a lot of different technologies.",
    games:
      "I came up with, designed and developed three browser games, [Ahoy!](ahoy), Facettes and [Iso-Potager](iso-potager). I'm now working on a fourth one, [La Haute Tour](la-haute-tour), a trivia game in the form of an RPG. With a colleague, I also co-created [Refurbished!](refurbished), a 3D co-op game.",
    app: 'With my kids, I designed and developed Scrountch, a family Android app, in Flutter and Dart.',
    talks: 'I also like writing and illustrating unusual [tech talks](keynotes).',
    cta: 'Got a project in mind?\n[Get in touch](contact) to talk about it.',
    metaTitle: 'Frontend developer, Vue.js & Nuxt, Bordeaux',
    metaDescription:
      'Freelance frontend developer specialized in Vue.js and Nuxt. Modern web apps, brochure sites and tech lead work. Based in Bordeaux, France.',
    metaKeywords:
      'florian leux, web developer bordeaux, vue.js developer, nuxt developer, frontend developer, freelance developer france, typescript, tailwind css',
  },
  keynotes: {
    kicker: 'here are my',
    heading: 'talks',
    intro: 'I also like writing and illustrating unusual tech talks.',
    onceUponATime:
      'One is about the frontend stack at Back Market, told as a storybook: ["Once upon a time in frontend"](once-upon-a-time-in-frontend).',
    lighthouse:
      'Another one is about the Lighthouse score and web performance, with a pirate theme. It\'s interactive, and the audience decides what comes next: ["Let\'s build a Lighthouse"](lets-build-a-lighthouse).',
    metaTitle: 'Frontend tech talks',
    metaDescription:
      'Tech talks by Florian Leux: "Once upon a time in frontend" about the Back Market stack and "Let\'s build a Lighthouse" about web performance.',
  },
  onceUponATime: {
    kicker: 'my talk',
    intro: 'An illustrated talk told as a storybook, about the frontend stack at Back Market.',
    story:
      'The audience follows the quest of the hero, a backend developer who has to build a "Backbutton". The hero has to work out which frontend stack the button needs, and each question leads to a part of the Back Market architecture.',
    event:
      "I gave this talk at the 2025 edition of BackCon, Back Market's annual internal tech conference.",
    metaTitle: 'Once upon a time in frontend, tech talk',
    metaDescription:
      'Illustrated tech talk by Florian Leux about the frontend stack at Back Market, told as a storybook.',
  },
  lighthouse: {
    kicker: 'my talk',
    intro:
      'An interactive talk about the Lighthouse score and web performance. The audience plays a pirate crew that has to improve the Lighthouse score of [BlackMarket](blackmarket), a parody of the Back Market site with a disastrous score.',
    votes:
      'For each metric in the Lighthouse score, the crew picks which patch to apply, using a [voting web app](vote) I built for the talk. The lighthouse on screen stands for the score: it changes after each vote, and the next slides are about the chosen patch.',
    unique:
      "Every run of this talk is different, because the audience's 5 votes decide what is on the slides.",
    event:
      "I first gave this talk at the 2026 edition of BackCon, Back Market's annual internal tech conference, in English, to an audience of 75 people.",
    introDemoAlt:
      'Demo: the audience answers a poll about web performance, then the Lighthouse score towers and the BlackMarket site scroll by',
    votesDemoAlt:
      'Demo: a vote between "TTFB" and "The critical rendering path", 75 pirate heads pick a side and option A wins with 56%',
    metaTitle: "Let's build a Lighthouse, web perf talk",
    metaDescription:
      'Interactive, pirate-themed talk by Florian Leux about the Lighthouse score and web performance. The audience decides the content.',
  },
  hauteTour: {
    kicker: 'storming',
    intro:
      'A [trivia RPG](game) where you climb a 6-floor tower and answer more than 6,000 questions, with chests, spells, an inventory and boss fights.',
    multiplayer:
      "It's a multiplayer game: each player joins one of two rival guilds, can cast spells on friends and foes, and has to team up with the rest of the guild to open the boss doors.",
    credits: 'I came up with it, designed it, illustrated it and developed it with Nuxt.',
    alt: 'Title screen: the golden "La Haute Tour" logo among the clouds and a "Connexion" button',
    metaTitle: 'La Haute Tour, trivia game',
    metaDescription:
      'La Haute Tour, a web trivia game designed, illustrated and developed by Florian Leux with Nuxt: 6 floors, chests, spells and bosses.',
  },
  ahoy: {
    kicker: 'prepare to board',
    intro:
      'A [pirate Battleship game](game) where you place your fleet, then take on 5 enemy captains one after another.',
    opponents: 'Each opponent has their own firing strategy and powers.',
    credits:
      'I came up with it, designed it and developed it with Vue.js. I started it in 2020 to learn the framework.',
    alt: 'Home screen "Ahoy !": a pirate wanted poster for £100,000 in front of a harbour, and the new game form',
    metaTitle: 'Ahoy!, pirate Battleship',
    metaDescription:
      'Ahoy!, a pirate-themed Battleship game designed and developed by Florian Leux with Vue.js: 5 enemy captains, each with their own strategy and powers.',
  },
  refurbished: {
    kicker: 'in the workshop of',
    intro:
      'A [3D co-op game](game), a tribute to Overcooked set in the world of Back Market, where two players refurbish phones at full speed to get the orders out.',
    team: "I co-created it with [Guillaume Amat](guillaume), a colleague, and developed it with Three.js. It's meant to be played with a controller, at conferences.",
    credits:
      'I did the art direction, the illustrations and the 3D (to learn Blender), and I worked on the code too.',
    alt: '35 seconds of gameplay: a pig and a crocodile repair phone parts in the workshop, then assemble and deliver the phone',
    metaTitle: 'Refurbished!, 3D co-op game',
    metaDescription:
      'Refurbished!, a 3D co-op game and a tribute to Overcooked set in the world of Back Market, co-created by Florian Leux and Guillaume Amat with Three.js.',
  },
  isoPotager: {
    kicker: 'getting muddy in',
    intro: 'A [3D vegetable garden](game) to build cell by cell, then watch through the seasons.',
    credits: 'I came up with it, designed it and developed it with Three.js.',
    alt: 'The game builds a garden: the wall and the house rise from the ground, then the beds, the path and the vegetables',
    metaTitle: 'Iso-Potager, 3D garden building game',
    metaDescription:
      'Iso-Potager, a 3D vegetable garden to build cell by cell in the browser, designed and developed by Florian Leux with Three.js.',
  },
  schema: {
    jobDev: 'Senior Frontend Developer',
    jobArt: 'Freelance Illustrator',
    webDevelopment: 'Web Development',
    digitalIllustration: 'Digital Illustration',
    artDirection: 'Art Direction',
    animation: '2D Animation',
    portfolioName: 'Toyso Illustration Portfolio',
    portfolioDescription:
      'Digital illustrations, animations and traditional drawings by Toyso (Florian Leux)',
  },
}

export default en
