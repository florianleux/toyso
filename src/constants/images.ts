import { lang } from '../i18n'
import type { ArtworkCollection } from '../types/artwork'

// Titre d'une œuvre dans les deux langues. Un titre écrit seul est le même en français et en anglais
const tr = (fr: string, en: string) => (lang === 'en' ? en : fr)

export const ILLUSTRATIONS: ArtworkCollection = {
  folderName: 'illustrations',
  altKind: 'illustration',
  detail: { basePath: '/art/illustrations', routeName: 'illustration' },
  artworks: [
    { fileName: 'abyss', title: 'Abyss', ratio: 'portrait' },
    { fileName: 'molitor', title: 'Molitor', ratio: 'portrait' },
    { fileName: 'game-night', title: 'Game night', ratio: 'portrait' },
    { fileName: 'gatcha', title: 'Gatcha', ratio: 'portrait' },
    { fileName: 'soup', title: 'Soup', ratio: 'portrait' },
    { fileName: 'morning-hunt', title: 'Morning Hunt', ratio: 'portrait' },
    { fileName: 'houston', title: 'Houston', ratio: 'portrait' },
    { fileName: 'sento', title: 'Sento', ratio: 'portrait' },
    { fileName: 'all-in', title: 'All in', ratio: 'portrait' },
    { fileName: 'bivouac', title: 'Bivouac', ratio: 'portrait' },
    { fileName: 'checkmate', title: 'Chess mates', ratio: 'portrait' },
    { fileName: 'gone-fishing', title: 'Gone fishing', ratio: 'portrait' },
    { fileName: 'situation-room', title: 'Situation room', ratio: 'portrait' },
    { fileName: 'fish-market', title: 'Fish Market', ratio: 'portrait' },
    { fileName: 'monster', title: 'Monster', ratio: 'portrait' },
    { fileName: 'mushroom', title: 'Mushroom', ratio: 'portrait' },
    { fileName: 'night-shift', title: 'Night Shift', ratio: 'portrait' },
    { fileName: 'scarecrow', title: 'Scarecrow', ratio: 'portrait' },
    { fileName: 'gladiator', title: 'Morituri te salutant', ratio: 'landscape' },
    { fileName: 'legacy', title: 'Legacy', ratio: 'landscape' },
    { fileName: 'bonsai', title: 'Bonsai', ratio: 'landscape' },
    { fileName: 'roleplay', title: 'The fellowship', ratio: 'landscape' },
    { fileName: 'izakaya', title: 'Izakaya', ratio: 'landscape' },
    { fileName: 'ebibi', title: 'Ebibi', ratio: 'portrait', noDetail: true },
    {
      fileName: 'doudous',
      title: tr('Doudous en folie', 'Cuddly toys gone wild'),
      ratio: 'landscape',
      noDetail: true,
    },
    {
      fileName: 'potimarron',
      title: tr('Potimarron', 'Red kuri squash'),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'buttercup',
      title: tr('Potiron Buttercup', 'Buttercup squash'),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'one-too-many',
      title: tr('Courge One too many', 'One Too Many pumpkin'),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'sukuna',
      title: tr('Courge Sukuna', 'Sukuna squash'),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'mormon-squash',
      title: tr('Courge mormone', 'Mormon squash'),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'cucurbita-maxima',
      title: tr('Planche de courges', 'Page of squashes'),
      ratio: 'landscape',
      noDetail: true,
    },
  ],
}

export const TRADITIONAL_DRAWINGS: ArtworkCollection = {
  folderName: 'traditional',
  altKind: 'traditional',
  artworks: [
    { fileName: 'worker', title: 'Worker', ratio: 'portrait' },
    { fileName: 'blue', title: 'Blue jeleton', ratio: 'portrait' },
    { fileName: 'pink', title: 'Pink jeleton', ratio: 'portrait' },
    { fileName: 'mammoth', title: 'Mammoth', ratio: 'landscape' },
    { fileName: 'unicorn', title: 'Unicorn', ratio: 'landscape' },
    { fileName: 'red', title: 'Red jeleton', ratio: 'landscape' },
    { fileName: 'boxer', title: 'Sparring partner', ratio: 'landscape' },
    { fileName: 'green', title: 'Green jeleton', ratio: 'portrait' },
    { fileName: 'green-2', title: 'Green jeleton 2', ratio: 'portrait' },
    { fileName: 'daruma', title: 'Daruma', ratio: 'portrait' },
    { fileName: 'white', title: 'White jeleton', ratio: 'portrait' },
    { fileName: 'dino', title: 'Dino jeleton', ratio: 'portrait' },
    { fileName: 'hammond', title: 'Before the park', ratio: 'portrait' },
    { fileName: 'owl', title: tr('Hibou samouraï', 'Samurai owl'), ratio: 'portrait' },
    { fileName: 'spider', title: tr('Araignée samouraï', 'Samurai spider'), ratio: 'portrait' },
    { fileName: 'badger', title: tr('Blaireau samouraï', 'Samurai badger'), ratio: 'landscape' },
    { fileName: 'eagle', title: tr('Aigle kendoka', 'Kendoka eagle'), ratio: 'portrait' },
    { fileName: 'octopus', title: tr('Pieuvre rock', 'Rock octopus'), ratio: 'landscape' },
    { fileName: 'gorilla-king', title: tr('Roi gorille', 'Gorilla king'), ratio: 'portrait' },
    { fileName: 'pug', title: tr('Carlin samouraï', 'Samurai pug'), ratio: 'portrait' },
    {
      fileName: 'rafting',
      title: tr('Dinosaures en rafting', 'Dinosaurs on a raft'),
      ratio: 'landscape',
    },
    { fileName: 'beagle', title: tr('Beagle geisha', 'Geisha beagle'), ratio: 'portrait' },
    {
      fileName: 'space-ape-king',
      title: tr("Roi singe de l'espace", 'Space ape king'),
      ratio: 'portrait',
    },
    { fileName: 'lumberjack', title: tr('Bûcheron', 'Lumberjack'), ratio: 'landscape' },
    {
      fileName: 'skeleton',
      title: tr('Squelette guerrier', 'Skeleton warrior'),
      ratio: 'portrait',
    },
    { fileName: 'frankenstein', title: 'Frankenstein', ratio: 'portrait' },
    { fileName: 'crocodile', title: tr('Crocodile ninja', 'Ninja crocodile'), ratio: 'landscape' },
    { fileName: 'gazelle', title: tr('Gazelle geisha', 'Geisha gazelle'), ratio: 'portrait' },
    { fileName: 'ant-samurai', title: tr('Fourmi samouraï', 'Samurai ant'), ratio: 'portrait' },
    { fileName: 'smash-team', title: tr('Équipe Smash', 'Smash team'), ratio: 'landscape' },
    {
      fileName: 'lizard-ranger',
      title: tr('Lézard garde forestier', 'Lizard ranger'),
      ratio: 'portrait',
    },
    { fileName: 'crossfit', title: 'Mat Fraser', ratio: 'portrait' },
    { fileName: 'gardener', title: tr('Jardinier', 'Gardener'), ratio: 'portrait' },
    { fileName: 'bear', title: tr('Ours samouraï', 'Samurai bear'), ratio: 'landscape' },
    { fileName: 'mole', title: tr('Taupe pèlerine', 'Pilgrim mole'), ratio: 'portrait' },
    { fileName: 'centipede', title: tr('Mille-pattes', 'Centipede'), ratio: 'landscape' },
    { fileName: 'platypus', title: tr('Ornithorynque ninja', 'Ninja platypus'), ratio: 'portrait' },
    { fileName: 'nestlings', title: tr('Oisillons', 'Nestlings'), ratio: 'landscape' },
    { fileName: 'llama', title: tr('Lama montagnard', 'Mountaineer llama'), ratio: 'portrait' },
    { fileName: 'raccoon', title: tr('Raton laveur kabuki', 'Kabuki raccoon'), ratio: 'landscape' },
    { fileName: 'kendo', title: tr('Duel de kendo', 'Kendo duel'), ratio: 'portrait' },
    { fileName: 'rabbit', title: tr('Lapine geisha', 'Geisha rabbit'), ratio: 'landscape' },
    {
      fileName: 'pufferfish',
      title: tr('Poisson-globe samouraï', 'Samurai pufferfish'),
      ratio: 'portrait',
    },
    { fileName: 'squid', title: tr('Calamar samouraï', 'Samurai squid'), ratio: 'landscape' },
  ],
}

export const ANIMATIONS: ArtworkCollection = {
  folderName: 'animations',
  altKind: 'animation',
  video: true,
  artworks: [
    { fileName: 'sorcerer', title: 'Sorcerer', ratio: 'portrait' },
    { fileName: 'feur', title: 'Feur', ratio: 'portrait' },
    { fileName: 'glurp', title: 'Glurp', ratio: 'portrait' },
    { fileName: 'hand', title: 'Hand', ratio: 'portrait' },
    { fileName: 'hey', title: 'Hey', ratio: 'portrait' },
    {
      fileName: 'mascotte-croquis',
      title: tr('Mascotte La Table des Savoirs', 'La Table des Savoirs mascot'),
      ratio: 'portrait',
    },
    {
      fileName: 'mascotte-apparition',
      title: tr(
        'Mascotte La Table des Savoirs, apparition',
        'La Table des Savoirs mascot, entrance'
      ),
      ratio: 'portrait',
    },
  ],
}

export const STUDIES: ArtworkCollection = {
  folderName: 'studies',
  altKind: 'study',
  detail: { basePath: '/art/studies', routeName: 'study' },
  artworks: [
    { fileName: 'angry', title: tr('Des gens en colère', 'Angry people'), ratio: 'landscape' },
    { fileName: 'assassins', title: tr('Des assassins', 'Assassins'), ratio: 'landscape' },
    { fileName: 'bacon', title: tr('De la charcuterie', 'Cured meats'), ratio: 'landscape' },
    { fileName: 'bakers', title: tr('Des boulangers', 'Bakers'), ratio: 'landscape' },
    { fileName: 'bonsais', title: tr('Des bonsaïs', 'Bonsai trees'), ratio: 'landscape' },
    { fileName: 'cabbages', title: tr('Des choux', 'Cabbages'), ratio: 'landscape' },
    { fileName: 'cats', title: tr('Des chats', 'Cats'), ratio: 'landscape' },
    { fileName: 'crabs', title: tr('Des crabes', 'Crabs'), ratio: 'landscape' },
    { fileName: 'desserts', title: tr('Des desserts', 'Desserts'), ratio: 'landscape' },
    { fileName: 'detectives', title: tr('Des détectives', 'Detectives'), ratio: 'landscape' },
    { fileName: 'dogs', title: tr('Des chiens', 'Dogs'), ratio: 'landscape' },
    {
      fileName: 'engines',
      title: tr('Des engins de chantier', 'Construction vehicles'),
      ratio: 'landscape',
    },
    { fileName: 'fair', title: tr('Des américains', 'Americans'), ratio: 'landscape' },
    { fileName: 'far-west', title: tr('Le Far West', 'The Wild West'), ratio: 'landscape' },
    { fileName: 'fighters', title: tr('Des combattants', 'Fighters'), ratio: 'landscape' },
    { fileName: 'ghosts', title: tr('Des fantômes', 'Ghosts'), ratio: 'landscape' },
    { fileName: 'grannies', title: tr('Des grand-mères', 'Grannies'), ratio: 'landscape' },
    { fileName: 'hats', title: tr('Des chapeaux', 'Hats'), ratio: 'landscape' },
    { fileName: 'kaijus', title: tr('Des kaijus', 'Kaiju'), ratio: 'landscape' },
    { fileName: 'knights', title: tr('Des chevaliers', 'Knights'), ratio: 'landscape' },
    { fileName: 'lighthouses', title: tr('Des phares', 'Lighthouses'), ratio: 'landscape' },
    {
      fileName: 'lord-of-the-rings',
      title: tr('Le Seigneur des Anneaux', 'The Lord of the Rings'),
      ratio: 'landscape',
    },
    { fileName: 'magicians', title: tr('Des magiciens', 'Wizards'), ratio: 'landscape' },
    { fileName: 'mushrooms', title: tr('Des champignons', 'Mushrooms'), ratio: 'landscape' },
    { fileName: 'natives', title: tr('Des amérindiens', 'Native Americans'), ratio: 'landscape' },
    {
      fileName: 'phantom-menace',
      title: tr('De la Menace Fantôme', 'The Phantom Menace'),
      ratio: 'landscape',
    },
    { fileName: 'pigs', title: tr('Des cochons', 'Pigs'), ratio: 'landscape' },
    { fileName: 'pirates', title: tr('Des pirates', 'Pirates'), ratio: 'landscape' },
    { fileName: 'plants', title: tr('Des plantes', 'Plants'), ratio: 'landscape' },
    { fileName: 'sandwiches', title: tr('Des sandwichs', 'Sandwiches'), ratio: 'landscape' },
    { fileName: 'skate', title: tr('Du skate', 'Skateboarding'), ratio: 'landscape' },
    { fileName: 'tatoo', title: tr('Des tatoués', 'Tattooed people'), ratio: 'landscape' },
    { fileName: 'tennis', title: tr('Du tennis', 'Tennis'), ratio: 'landscape' },
    { fileName: 'tools', title: tr('Des outils', 'Tools'), ratio: 'landscape' },
  ],
}

export const CHARACTERS: ArtworkCollection = {
  folderName: 'characters',
  altKind: 'character',
  detail: { basePath: '/art/characters', routeName: 'character' },
  artworks: [
    { fileName: 'ant', title: 'Salahzhar', ratio: 'portrait' },
    { fileName: 'cars', title: 'Rusty', ratio: 'landscape' },
    { fileName: 'chainsaw', title: tr('Tronchatonneuse', 'Chainpaw'), ratio: 'portrait' },
    { fileName: 'dandelion', title: 'Volgar', ratio: 'portrait' },
    { fileName: 'et', title: 'X-124-BG', ratio: 'landscape' },
    { fileName: 'farmer', title: 'Richard', ratio: 'portrait' },
    { fileName: 'forge', title: tr('Forgeron', 'Blacksmith'), ratio: 'portrait' },
    { fileName: 'harry', title: 'Harry', ratio: 'portrait' },
    { fileName: 'hagrid', title: 'Hagrid', ratio: 'portrait' },
    { fileName: 'jacko', title: 'Jack-o', ratio: 'portrait' },
    { fileName: 'kombat', title: 'Fatal K', ratio: 'landscape' },
    { fileName: 'lovegirl', title: 'Love Girl', ratio: 'portrait' },
    { fileName: 'luchalibre', title: 'Los hermanos', ratio: 'landscape' },
    { fileName: 'oktoberfest', title: 'Octo Berfest', ratio: 'portrait' },
    { fileName: 'perfume', title: tr('Le parfumeur', 'The perfumer'), ratio: 'landscape' },
    { fileName: 'pigbot', title: 'Pigbot', ratio: 'landscape' },
    { fileName: 'pirate', title: 'R4CKH4M', ratio: 'landscape' },
    { fileName: 'tournesol', title: 'Triphon', ratio: 'portrait' },
    { fileName: 'vlad', title: 'Vlad', ratio: 'portrait' },
    { fileName: 'yellow', title: tr('Monsieur jaune', 'Mister Yellow'), ratio: 'portrait' },
    { fileName: 'king', title: tr('Roi', 'King'), ratio: 'portrait' },
    { fileName: 'knight', title: tr('Chevalier', 'Knight'), ratio: 'portrait' },
    { fileName: 'peasant', title: tr('Paysan', 'Peasant'), ratio: 'portrait' },
  ],
}

export const ONCE_UPON_A_TIME_IN_FRONTEND: ArtworkCollection = {
  folderName: 'once-upon-a-time-in-frontend',
  altKind: 'default',
  artworks: [
    {
      fileName: 'once-upon-05',
      title: 'once upon a time in frontend - slide 5',
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-01',
      title: 'once upon a time in frontend - slide 1',
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-09',
      title: 'once upon a time in frontend - slide 9',
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-02',
      title: 'once upon a time in frontend - slide 2',
      ratio: 'landscape',
    },

    {
      fileName: 'once-upon-07',
      title: 'once upon a time in frontend - slide 7',
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-04',
      title: 'once upon a time in frontend - slide 4',
      ratio: 'landscape',
    },

    {
      fileName: 'once-upon-08',
      title: 'once upon a time in frontend - slide 8',
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-06',
      title: 'once upon a time in frontend - slide 6',
      ratio: 'landscape',
    },

    {
      fileName: 'once-upon-03',
      title: 'once upon a time in frontend - slide 3',
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-10',
      title: 'once upon a time in frontend - slide 10',
      ratio: 'landscape',
    },
  ],
}

export const LETS_BUILD_A_LIGHTHOUSE_SLIDES: ArtworkCollection = {
  folderName: 'lets-build-a-lighthouse',
  altKind: 'default',
  artworks: [
    { fileName: 'lighthouse-01', title: "let's build a lighthouse - slide 1", ratio: 'landscape' },
    { fileName: 'lighthouse-02', title: "let's build a lighthouse - slide 2", ratio: 'landscape' },
    { fileName: 'lighthouse-03', title: "let's build a lighthouse - slide 3", ratio: 'landscape' },
    { fileName: 'lighthouse-04', title: "let's build a lighthouse - slide 4", ratio: 'landscape' },
  ],
}

export const LETS_BUILD_A_LIGHTHOUSE_VOTES: ArtworkCollection = {
  folderName: 'lets-build-a-lighthouse',
  altKind: 'default',
  artworks: [
    {
      fileName: 'lighthouse-vote-01',
      title: "let's build a lighthouse - vote 1",
      ratio: 'portrait',
    },
    {
      fileName: 'lighthouse-vote-02',
      title: "let's build a lighthouse - vote 2",
      ratio: 'portrait',
    },
    {
      fileName: 'lighthouse-vote-03',
      title: "let's build a lighthouse - vote 3",
      ratio: 'portrait',
    },
    {
      fileName: 'lighthouse-vote-04',
      title: "let's build a lighthouse - vote 4",
      ratio: 'portrait',
    },
  ],
}

export const ALL_COLLECTIONS: ArtworkCollection[] = [
  ILLUSTRATIONS,
  ANIMATIONS,
  TRADITIONAL_DRAWINGS,
  STUDIES,
  CHARACTERS,
]

export const LA_HAUTE_TOUR_SCREENSHOTS: ArtworkCollection = {
  folderName: 'la-haute-tour',
  altKind: 'default',
  artworks: [
    {
      fileName: 'haute-tour-intro',
      title: tr("la haute tour - l'introduction", 'la haute tour - the introduction'),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-question',
      title: tr('la haute tour - une question', 'la haute tour - a question'),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-mimic',
      title: tr('la haute tour - le mimic', 'la haute tour - the mimic'),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-volumen',
      title: tr('la haute tour - le volumen', 'la haute tour - the scroll'),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-grimoire',
      title: tr('la haute tour - le grimoire', 'la haute tour - the spellbook'),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-porte',
      title: tr('la haute tour - la porte de la lune', 'la haute tour - the moon door'),
      ratio: 'landscape',
    },
  ],
}

export const AHOY_SCREENSHOTS: ArtworkCollection = {
  folderName: 'ahoy',
  altKind: 'default',
  artworks: [
    {
      fileName: 'ahoy-placement',
      title: tr('ahoy - la phase de placement', 'ahoy - placing the fleet'),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-flotte',
      title: tr('ahoy - la flotte placée', 'ahoy - the fleet in place'),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-combat',
      title: tr('ahoy - le début du combat', 'ahoy - the start of the battle'),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-reglages',
      title: tr('ahoy - les paramètres', 'ahoy - the settings'),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-adversaire',
      title: tr('ahoy - le prochain adversaire', 'ahoy - the next opponent'),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-combat-avance',
      title: tr('ahoy - le combat', 'ahoy - the battle'),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-bureau',
      title: tr("ahoy - le bureau d'aventurier", "ahoy - the adventurer's desk"),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-bureau-anime',
      title: tr("ahoy - le bureau d'aventurier animé", "ahoy - the adventurer's desk, animated"),
      ratio: 'landscape',
      video: true,
    },
    {
      fileName: 'ahoy-pipe',
      title: tr('ahoy - le fumeur de pipe', 'ahoy - the pipe smoker'),
      ratio: 'landscape',
    },
  ],
}

export const REFURBISHED_SCREENSHOTS: ArtworkCollection = {
  folderName: 'refurbished',
  altKind: 'default',
  artworks: [
    {
      fileName: 'refurbished-menu',
      title: tr('refurbished - le menu', 'refurbished - the menu'),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-reparation',
      title: tr('refurbished - la réparation', 'refurbished - the repair'),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-transport',
      title: tr('refurbished - le transport', 'refurbished - the transport'),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-livraison',
      title: tr('refurbished - la livraison', 'refurbished - the delivery'),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-buddy',
      title: tr('refurbished - le choix du personnage', 'refurbished - choosing a character'),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-mission',
      title: tr('refurbished - la mission', 'refurbished - the mission'),
      ratio: 'landscape',
    },
  ],
}

export const LA_TABLE_DES_SAVOIRS_THEMES: ArtworkCollection = {
  folderName: 'la-table-des-savoirs',
  altKind: 'character',
  artworks: [
    {
      fileName: 'theme-classique',
      title: tr(
        'Mascotte La Table des Savoirs - thème Classique',
        'La Table des Savoirs mascot - Classic theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-cinema-et-tv',
      title: tr(
        'Mascotte La Table des Savoirs - thème Cinéma et TV',
        'La Table des Savoirs mascot - Film and TV theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-musique',
      title: tr(
        'Mascotte La Table des Savoirs - thème Musique',
        'La Table des Savoirs mascot - Music theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-web-et-jeu-video',
      title: tr(
        'Mascotte La Table des Savoirs - thème Web et Jeu Vidéo',
        'La Table des Savoirs mascot - Web and Video Games theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-sport',
      title: tr(
        'Mascotte La Table des Savoirs - thème Sport',
        'La Table des Savoirs mascot - Sports theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-sciences',
      title: tr(
        'Mascotte La Table des Savoirs - thème Sciences',
        'La Table des Savoirs mascot - Science theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-plantes-et-animaux',
      title: tr(
        'Mascotte La Table des Savoirs - thème Plantes & Animaux',
        'La Table des Savoirs mascot - Plants & Animals theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-histoire',
      title: tr(
        'Mascotte La Table des Savoirs - thème Histoire',
        'La Table des Savoirs mascot - History theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-geographie',
      title: tr(
        'Mascotte La Table des Savoirs - thème Géographie',
        'La Table des Savoirs mascot - Geography theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-autres',
      title: tr(
        'Mascotte La Table des Savoirs - thème Autres',
        'La Table des Savoirs mascot - Other theme'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-noel',
      title: tr(
        'Mascotte La Table des Savoirs - thème Noël',
        'La Table des Savoirs mascot - Christmas theme'
      ),
      ratio: 'portrait',
    },
  ],
}

export const LA_TABLE_DES_SAVOIRS_POSITIONS: ArtworkCollection = {
  folderName: 'la-table-des-savoirs',
  altKind: 'character',
  artworks: [
    {
      fileName: 'position-neutre',
      title: tr(
        'Mascotte La Table des Savoirs - position neutre',
        'La Table des Savoirs mascot - neutral pose'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'position-bras-leves',
      title: tr(
        'Mascotte La Table des Savoirs - position bras levés',
        'La Table des Savoirs mascot - arms up'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'position-bras-sur-la-taille',
      title: tr(
        'Mascotte La Table des Savoirs - position bras sur la taille',
        'La Table des Savoirs mascot - hands on hips'
      ),
      ratio: 'portrait',
    },
  ],
}

export const LA_TABLE_DES_SAVOIRS_RECHERCHES: ArtworkCollection = {
  folderName: 'la-table-des-savoirs',
  altKind: 'character',
  artworks: Array.from({ length: 8 }, (_, i) => ({
    fileName: `recherche-0${i + 1}`,
    title: tr(
      `Mascotte La Table des Savoirs - recherches ${i + 1}`,
      `La Table des Savoirs mascot - sketches ${i + 1}`
    ),
    ratio: 'landscape' as const,
  })),
}

// Carnets de croquis : la couverture de la grille en /sketchbooks/<id>.webp (cadre commun, carnets fins
// à 3/5 de la hauteur des larges), le livre dans /sketchbooks/<id>/ (0.webp = couverture).
// Sans titre, le carnet s'appelle « n°<id> ». `pages: 0` : couverture seule, pas de page détail
export const SKETCHBOOKS: ArtworkCollection = {
  folderName: 'sketchbooks',
  altKind: 'sketchbook',
  detail: { basePath: '/art/sketchbooks', routeName: 'sketchbook' },
  artworks: [
    { fileName: '1', title: 'Patchole', ratio: 'portrait', pages: 91 },
    { fileName: '2', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '3', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '4', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '5', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '6', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '7', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '8', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '9', title: 'Burger', ratio: 'portrait', pages: 117 },
    { fileName: '10', title: tr('Monstres', 'Monsters'), ratio: 'portrait', pages: 123 },
    { fileName: '11', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '12', title: "King's row", ratio: 'portrait', pages: 121 },
    { fileName: '13', title: 'Sh*t show', ratio: 'portrait', pages: 119 },
  ],
}

export const EMILIEN: ArtworkCollection = {
  folderName: 'emilien',
  altKind: 'default',
  artworks: [
    {
      fileName: 'vignette-site-de-quiz',
      title: tr(
        "Vignette YouTube d'Emilien - Je sors un site de quiz",
        'YouTube thumbnail for Emilien - Je sors un site de quiz'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'vignette-k-culture',
      title: tr(
        "Vignette YouTube d'Emilien - K Culture, Emilien VS Etoiles",
        'YouTube thumbnail for Emilien - K Culture, Emilien VS Etoiles'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'vignette-squiz',
      title: tr(
        "Vignette YouTube d'Emilien - On joue à Squiz",
        'YouTube thumbnail for Emilien - On joue à Squiz'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'vignette-futur-goat',
      title: tr(
        "Vignette YouTube d'Emilien - Futur GOAT, Valorant",
        'YouTube thumbnail for Emilien - Futur GOAT, Valorant'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ecran-attente-jour',
      title: tr(
        "Écran d'attente Twitch d'Emilien - Le live commence bientôt, jour",
        '"Starting soon" Twitch screen for Emilien, day'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ecran-attente-nuit',
      title: tr(
        "Écran d'attente Twitch d'Emilien - Le live commence bientôt, nuit",
        '"Starting soon" Twitch screen for Emilien, night'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'zevent-donation-goals',
      title: tr(
        "Donation goals d'Emilien pour le ZEvent",
        "Emilien's donation goals for the ZEvent"
      ),
      ratio: 'landscape',
    },
  ],
}
