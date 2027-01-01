import { lang } from '../i18n'
import type { ArtworkCollection } from '../types/artwork'

// Titre ou description d'une œuvre dans les deux langues. Un titre écrit seul est le même en français
// et en anglais
const tr = (fr: string, en: string) => (lang === 'en' ? en : fr)

export const ILLUSTRATIONS: ArtworkCollection = {
  folderName: 'illustrations',
  detail: { basePath: '/art/illustrations', routeName: 'illustration' },
  artworks: [
    {
      fileName: 'abyss',
      title: 'Abyss',
      description: tr(
        "Deux scaphandriers avancent au fond de l'océan vers une pieuvre géante, au milieu de méduses et d'épaves de fusées",
        'Two divers walk across the ocean floor towards a giant octopus, among jellyfish and sunken rockets'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'molitor',
      title: 'Molitor',
      description: tr(
        'Un nageur flotte sur le dos dans une grande piscine Art déco',
        'A swimmer floats on their back in a large Art Deco pool'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'game-night',
      title: 'Game night',
      description: tr(
        "Assis sur l'escalier d'un château, un vampire joue à la console, deux fantômes lumineux regardent par-dessus son épaule",
        'A vampire sits on castle steps playing a handheld console while two glowing ghosts look over his shoulder'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'gatcha',
      title: 'Gatcha',
      description: tr(
        "Deux enfants regardent la pince d'une machine à peluches soulever un chien violet au-dessus d'un tas de jouets",
        'Two children watch the claw of an arcade machine lift a purple toy dog above a pile of plushies'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'soup',
      title: 'Soup',
      description: tr(
        "Une sorcière touille un chaudron vert fumant pendant qu'une autre attrape un bocal sur l'étagère",
        'A witch stirs a steaming green cauldron while another reaches for a jar on the shelf'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'morning-hunt',
      title: 'Morning Hunt',
      description: tr(
        "Un vieux chasseur bardé de cors avance dans un bois rouge, sans voir l'immense créature poilue juste derrière lui",
        'An old hunter loaded with horns creeps through a red wood, unaware of the huge hairy creature right behind him'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'houston',
      title: 'Houston',
      description: tr(
        "Un astronaute dérive dans l'espace, les mains levées, relié à un long câble orange",
        'An astronaut drifts through space with both hands up, attached to a long orange cable'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'sento',
      title: 'Sento',
      description: tr(
        'Un samouraï se détend dans un bain japonais, les yeux fermés, une serviette sur la tête',
        'A samurai relaxes in a Japanese bath, eyes closed, with a towel on his head'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'all-in',
      title: 'All in',
      description: tr(
        "Des animaux en combinaison d'astronaute jouent au poker en apesanteur, entourés de cartes et de jetons",
        'Animals in spacesuits play poker in zero gravity, surrounded by floating cards and chips'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'bivouac',
      title: 'Bivouac',
      description: tr(
        'Une astronaute se repose contre un dragon vaincu et fait griller sa queue sur un feu de camp, sous un ciel étoilé',
        'An astronaut rests against a slain dragon and roasts its tail over a campfire, under a starry sky'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'checkmate',
      title: 'Chess mates',
      description: tr(
        'Dans un parc en automne, un gros monsieur couvert de pigeons réfléchit aux échecs face à une vieille dame',
        'In an autumn park, a large man covered in pigeons ponders a chess game against an old lady'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'gone-fishing',
      title: 'Gone fishing',
      description: tr(
        'Une créature à tentacules prend en photo un pêcheur et un enfant enlacés par un monstre marin',
        "A tentacled creature photographs a fisherman and a child wrapped in a sea monster's arms"
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'situation-room',
      title: 'Situation room',
      description: tr(
        'Un général pousse des figurines de soldats sur une carte du monde, dans une salle de crise enfumée',
        'A general pushes toy soldiers across a world map in a smoky war room'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'fish-market',
      title: 'Fish Market',
      description: tr(
        "Un poissonnier s'accoude à son étal de crabes et de poulpes, sous des lanternes japonaises et devant des aquariums",
        'A fishmonger leans on a stall of crabs and octopus, under Japanese lanterns and in front of fish tanks'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'monster',
      title: 'Monster',
      description: tr(
        "Vu de haut, un savant s'affaire sur un monstre bleu allongé sur une table d'opération, entre câbles, bocaux et outils",
        'Seen from above, a scientist works on a blue monster lying on an operating table, among cables, jars and tools'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'mushroom',
      title: 'Mushroom',
      description: tr(
        'Deux explorateurs en combinaison jaune découvrent un champignon géant et lumineux dans une forêt sombre',
        'Two explorers in yellow suits find a giant glowing mushroom in a dark forest'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'night-shift',
      title: 'Night Shift',
      description: tr(
        'Un mécano mange des nouilles devant une tablette, dans un atelier encombré où pend un robot enchaîné',
        'A mechanic eats noodles in front of a tablet, in a cluttered workshop where a robot hangs from chains'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'scarecrow',
      title: 'Scarecrow',
      description: tr(
        'Assis sur une botte de paille au crépuscule, un épouvantail tient un corbeau sur son bras, devant une grange rouge',
        'A scarecrow sits on a hay bale at dusk with a crow on its arm, in front of a red barn'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'gladiator',
      title: 'Morituri te salutant',
      description: tr(
        "Dans une arène, un petit gladiateur au casque à crinière rouge affronte un colosse armé d'une masse et d'un filet",
        'In an arena, a small gladiator with a red crest faces a giant armed with a mace and a net'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'legacy',
      title: 'Legacy',
      description: tr(
        'Un roi à la longue barbe rousse montre une épée lumineuse à deux fillettes émerveillées',
        'A king with a long red beard shows a glowing sword to two delighted little girls'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'bonsai',
      title: 'Bonsai',
      description: tr(
        "De dos, un jardinier taille un bonsaï à son établi, entouré d'arbres miniatures rouges",
        'Seen from behind, a gardener trims a bonsai at a workbench, surrounded by miniature red trees'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'roleplay',
      title: 'The fellowship',
      description: tr(
        "Cinq amis jouent à un jeu de rôle autour d'une table, leurs personnages apparaissent dans la fumée verte au-dessus d'eux",
        'Five friends play a tabletop role-playing game while their characters appear in the green smoke above them'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'izakaya',
      title: 'Izakaya',
      description: tr(
        "Dans un bar japonais, une serveuse porte une bière et un cuisinier attend, pendant qu'un client mange seul au comptoir",
        'In a Japanese bar, a waitress carries a beer and a cook stands by while a customer eats alone at the counter'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'grandes-vacances',
      title: tr('Grandes vacances', 'Summer holidays'),
      description: tr(
        'Un squelette en bob tient une pelle sous un parasol, un autre bronze sur un transat avec un réflecteur, parmi des crânes et des fantômes rouges',
        'A skeleton in a sun hat holds a toy shovel under a parasol, another tans on a deckchair with a reflector, among skulls and red ghosts'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ebibi',
      title: 'Ebibi',
      description: tr(
        "La silhouette d'un enfant et d'un chat noir flotte devant la tête d'un immense cerf blanc aux bois dorés",
        'The silhouettes of a child and a black cat float in front of the head of a huge white deer with golden antlers'
      ),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'doudous',
      title: tr('Doudous en folie', 'Cuddly toys gone wild'),
      description: tr(
        'Des peluches colorées prennent la pose, un soleil souriant bande les muscles au centre',
        'Colourful cuddly toys strike a pose, with a smiling sun flexing its muscles in the middle'
      ),
      ratio: 'landscape',
      noDetail: true,
    },
    {
      fileName: 'potimarron',
      title: tr('Potimarron', 'Red kuri squash'),
      description: tr(
        'Un potimarron orange vif sur fond beige, avec la légende « Le potimarron »',
        'A bright orange red kuri squash on a beige background, captioned "Le potimarron"'
      ),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'buttercup',
      title: tr('Potiron Buttercup', 'Buttercup squash'),
      description: tr(
        'Un potiron vert foncé à rayures claires, avec la légende « Potiron Burgess Strain Buttercup »',
        'A dark green squash with pale stripes, captioned "Potiron Burgess Strain Buttercup"'
      ),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'one-too-many',
      title: tr('Courge One too many', 'One Too Many pumpkin'),
      description: tr(
        'Une citrouille ronde, orange tachetée de blanc, avec la légende « Cucurbita maxima, One too many »',
        'A round orange pumpkin speckled with white, captioned "Cucurbita maxima, One too many"'
      ),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'sukuna',
      title: tr('Courge Sukuna', 'Sukuna squash'),
      description: tr(
        'Une longue courge verte en forme de concombre, avec la légende « Cucurbita maxima, Sukuna »',
        'A long green squash shaped like a cucumber, captioned "Cucurbita maxima, Sukuna"'
      ),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'mormon-squash',
      title: tr('Courge mormone', 'Mormon squash'),
      description: tr(
        'Une courge orange et vert foncé avec sa tige et ses vrilles, et la légende « Cucurbita maxima, Mormon squash »',
        'An orange and dark green squash with its stem and tendrils, captioned "Cucurbita maxima, Mormon squash"'
      ),
      ratio: 'portrait',
      noDetail: true,
    },
    {
      fileName: 'cucurbita-maxima',
      title: tr('Planche de courges', 'Page of squashes'),
      description: tr(
        'Planche de dix courges de formes et de couleurs variées, comme dans un vieux livre de botanique, titrée « Cucurbita maxima »',
        'Ten squashes of various shapes and colours, laid out like an old botanical plate titled "Cucurbita maxima"'
      ),
      ratio: 'landscape',
      noDetail: true,
    },
  ],
}

export const TRADITIONAL_DRAWINGS: ArtworkCollection = {
  folderName: 'traditional',
  artworks: [
    {
      fileName: 'worker',
      title: 'Worker',
      description: tr(
        'Un golem de pierre en gilet orange casse le sol au marteau-piqueur, entre deux cônes de chantier',
        'A stone golem in an orange safety vest breaks the ground with a jackhammer, between two traffic cones'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'blue',
      title: 'Blue jeleton',
      description: tr(
        'Un squelette pris dans de la gelée bleue, la tête dans un cube, joue de la guitare',
        'A skeleton covered in blue jelly, its head inside a cube, plays the guitar'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'pink',
      title: 'Pink jeleton',
      description: tr(
        'Un squelette couvert de gelée rose brandit une lance',
        'A skeleton covered in pink jelly raises a spear'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'mammoth',
      title: 'Mammoth',
      description: tr(
        'Un squelette de mammouth marche, les pattes et les défenses couvertes de gelée orange',
        'A mammoth skeleton walks, its legs and tusks covered in orange jelly'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'unicorn',
      title: 'Unicorn',
      description: tr(
        "Un squelette de licorne lève la tête, couvert de gelée violette semée d'étoiles",
        'A unicorn skeleton lifts its head, covered in purple jelly dotted with stars'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'red',
      title: 'Red jeleton',
      description: tr(
        "Un squelette couvert de gelée rouge lève une hache et s'abrite derrière un grand bouclier criblé de flèches",
        'A skeleton covered in red jelly raises an axe and shelters behind a large shield full of arrows'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'boxer',
      title: 'Sparring partner',
      description: tr(
        'Un poisson-chat musclé, gants de boxe rouges et short jaune, montre les dents',
        'A muscular catfish in red boxing gloves and yellow shorts bares its teeth'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'green',
      title: 'Green jeleton',
      description: tr(
        'Un squelette à plusieurs bras, englué dans une masse de gelée verte, lève une massue à pointes',
        'A skeleton with several arms, stuck in a mound of green jelly, raises a spiked club'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'green-2',
      title: 'Green jeleton 2',
      description: tr(
        'Un squelette couvert de gelée vert émeraude dégaine un sabre doré',
        'A skeleton covered in emerald green jelly draws a golden sword'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'daruma',
      title: 'Daruma',
      description: tr(
        'Trois darumas en gelée rouge, un grand et deux petits, avec un visage de squelette en colère',
        'Three red jelly daruma dolls, one large and two small, with angry skeleton faces'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'white',
      title: 'White jeleton',
      description: tr(
        'Un squelette couvert de gelée blanche tient un katana dressé à deux mains, le fourreau à la hanche',
        'A skeleton covered in white jelly holds up a katana in both hands, with the scabbard at its hip'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'dino',
      title: 'Dino jeleton',
      description: tr(
        'Un squelette de tyrannosaure se tient debout, le museau pris dans une bulle de gelée bleue',
        'A tyrannosaurus skeleton stands with its snout caught in a bubble of blue jelly'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'hammond',
      title: 'Before the park',
      description: tr(
        "Un homme en costume et chapeau éclaire un squelette de dinosaure pris dans un énorme bloc d'ambre",
        'A man in a suit and hat shines a light on a dinosaur skeleton trapped in a huge block of amber'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'owl',
      title: tr('Hibou samouraï', 'Samurai owl'),
      description: tr(
        "Un hibou samouraï en armure jaune et rouge dégaine son sabre, l'air furieux",
        'An owl samurai in yellow and red armour draws its sword with a furious look'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'spider',
      title: tr('Araignée samouraï', 'Samurai spider'),
      description: tr(
        "Une araignée violette en armure de samouraï tient une fiole d'où sort une fumée verte en forme de crâne",
        'A purple spider in samurai armour holds a flask releasing green smoke in the shape of a skull'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'badger',
      title: tr('Blaireau samouraï', 'Samurai badger'),
      description: tr(
        'Un blaireau en armure de samouraï rouge et jaune brandit deux sabres',
        'A badger in red and yellow samurai armour brandishes two swords'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'eagle',
      title: tr('Aigle kendoka', 'Kendoka eagle'),
      description: tr(
        "Un aigle en tenue de kendo bleue, foulard rouge à pois sur la tête, porte son sabre de bambou sur l'épaule",
        'An eagle in blue kendo gear and a red spotted headscarf rests its bamboo sword on its shoulder'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'octopus',
      title: tr('Pieuvre rock', 'Rock octopus'),
      description: tr(
        'Une pieuvre orange en veste de cuir tient une bouteille de whisky, un tournevis et des bagues à tête de mort',
        'An orange octopus in a leather jacket holds a bottle of whiskey and a screwdriver, and wears skull rings'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'gorilla-king',
      title: tr('Roi gorille', 'Gorilla king'),
      description: tr(
        "Un gorille couronné trône avec un sceptre, au milieu de pièces d'or et de peaux de banane",
        'A crowned gorilla sits on a throne with a sceptre, among gold coins and banana peels'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'pug',
      title: tr('Carlin samouraï', 'Samurai pug'),
      description: tr(
        'Un carlin en armure de samouraï tient un sabre laser rouge et lève une main mécanique',
        'A pug in samurai armour holds a red lightsaber and raises a mechanical hand'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'rafting',
      title: tr('Dinosaures en rafting', 'Dinosaurs on a raft'),
      description: tr(
        'Deux tyrannosaures en gilet de sauvetage dévalent les vagues dans un canoë rouge',
        'Two tyrannosaurs in life jackets ride the waves in a red canoe'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'beagle',
      title: tr('Beagle geisha', 'Geisha beagle'),
      description: tr(
        "Un beagle geisha en kimono jaune à motifs d'os tient une ombrelle, sous une pluie de pétales roses",
        'A geisha beagle in a yellow kimono patterned with bones holds a parasol under falling pink petals'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'space-ape-king',
      title: tr("Roi singe de l'espace", 'Space ape king'),
      description: tr(
        "Un chimpanzé avec un casque d'astronaute et une couronne trône, une canne à la main, des planètes autour de lui",
        'A chimpanzee wearing a space helmet and a crown sits on a throne, cane in hand, with planets around him'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'lumberjack',
      title: tr('Bûcheron', 'Lumberjack'),
      description: tr(
        "Une mante religieuse en chemise de bûcheron et bonnet rouge porte un tronc d'arbre sur les épaules",
        'A praying mantis in a lumberjack shirt and red beanie carries a tree trunk on its shoulders'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'skeleton',
      title: tr('Squelette guerrier', 'Skeleton warrior'),
      description: tr(
        'Un squelette à épaulettes hérissées de pointes lève un sabre, des flammes bleues sortent de ses orbites',
        'A skeleton with spiked shoulder pads raises a sword as blue flames pour from its eye sockets'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'frankenstein',
      title: 'Frankenstein',
      description: tr(
        'Un monstre de Frankenstein vert et musclé, en short rouge, des ampoules rouges plantées dans le dos',
        "A muscular green Frankenstein's monster in red shorts, with red light bulbs planted in its back"
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'crocodile',
      title: tr('Crocodile ninja', 'Ninja crocodile'),
      description: tr(
        'Un crocodile ninja géant crache un jet bleu et frappe un adversaire de métal au-dessus de toits rouges',
        'A giant ninja crocodile spits a blue beam and punches a metal opponent above red rooftops'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'gazelle',
      title: tr('Gazelle geisha', 'Geisha gazelle'),
      description: tr(
        'Une gazelle geisha en kimono jaune cache son museau derrière un éventail, devant une ombrelle rouge',
        'A geisha gazelle in a yellow kimono hides her muzzle behind a fan, in front of a red parasol'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'ant-samurai',
      title: tr('Fourmi samouraï', 'Samurai ant'),
      description: tr(
        'Une fourmi en tenue de samouraï bleue porte deux sabres rouges et un éventail de guerre dans le dos',
        'An ant in blue samurai clothes carries two red swords, with a war fan on its back'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'smash-team',
      title: tr('Équipe Smash', 'Smash team'),
      description: tr(
        'Cinq personnages foncent en groupe dans une explosion, dont un oiseau casqué et une boule brune aux oreilles pointues',
        'Five characters charge out of an explosion, including a helmeted bird and a brown ball with pointed ears'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'lizard-ranger',
      title: tr('Lézard garde forestier', 'Lizard ranger'),
      description: tr(
        "Un lézard orange en tenue de garde forestier porte sur l'épaule un fusil encore fumant",
        'An orange lizard in a ranger uniform carries a smoking rifle on its shoulder'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'crossfit',
      title: 'Mat Fraser',
      description: tr(
        "L'athlète Mat Fraser, torse nu et en short rouge numéro 16, sourit et montre trois médailles d'or",
        'Athlete Mat Fraser, shirtless in red number 16 shorts, smiles and holds up three gold medals'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'gardener',
      title: tr('Jardinier', 'Gardener'),
      description: tr(
        'Un gros jardinier barbu en bretelles lève une carotte géante, debout dans son potager',
        'A large bearded gardener in braces holds up a giant carrot, standing in his vegetable patch'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'bear',
      title: tr('Ours samouraï', 'Samurai bear'),
      description: tr(
        "Un ours coiffé d'un casque de samouraï grogne et tient un sabre, une grosse corde autour de la taille",
        'A bear in a samurai helmet growls and holds a sword, with a thick rope around its waist'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'mole',
      title: tr('Taupe pèlerine', 'Pilgrim mole'),
      description: tr(
        "Une taupe à lunettes rondes, chargée d'un énorme sac, s'appuie sur un bâton de pèlerin",
        "A mole in round glasses, loaded with a huge pack, leans on a pilgrim's staff"
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'centipede',
      title: tr('Mille-pattes', 'Centipede'),
      description: tr(
        "Un mille-pattes casqué, couvert d'étendards déchirés, rampe sur un champ de bataille jonché de flèches",
        'A helmeted centipede covered in torn banners crawls across a battlefield littered with arrows'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'platypus',
      title: tr('Ornithorynque ninja', 'Ninja platypus'),
      description: tr(
        "Un ornithorynque ninja surgit d'un nuage de fumée",
        'A ninja platypus bursts out of a cloud of smoke'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'nestlings',
      title: tr('Oisillons', 'Nestlings'),
      description: tr(
        'Trois oisillons en kimono piaillent dans leur nid, un sabre dans le dos',
        'Three nestlings in kimonos chirp in their nest, with swords on their backs'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'llama',
      title: tr('Lama montagnard', 'Mountaineer llama'),
      description: tr(
        'Un lama tire la langue, équipé de cordes, de piolets et de sandales à crampons',
        'A llama sticks out its tongue, equipped with ropes, ice axes and spiked sandals'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'raccoon',
      title: tr('Raton laveur kabuki', 'Kabuki raccoon'),
      description: tr(
        'Accroupi, un raton laveur au masque de kabuki tient un éventail de guerre dans chaque main',
        'A crouching raccoon in a kabuki mask holds a war fan in each hand'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'kendo',
      title: tr('Duel de kendo', 'Kendo duel'),
      description: tr(
        'Un hippopotame et un rhinocéros en tenue de kendo croisent leurs sabres de bambou en riant',
        'A hippo and a rhino in kendo gear cross bamboo swords, laughing'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'rabbit',
      title: tr('Lapine geisha', 'Geisha rabbit'),
      description: tr(
        "Une lapine coiffée en geisha s'interroge devant une armure cassée, un cheval à roulettes derrière elle",
        'A rabbit with a geisha hairstyle puzzles over a broken suit of armour, with a toy horse on wheels behind her'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'pufferfish',
      title: tr('Poisson-globe samouraï', 'Samurai pufferfish'),
      description: tr(
        'Un poisson-globe en armure de samouraï flotte parmi les bulles, un sabre dans chaque main',
        'A pufferfish in samurai armour floats among bubbles, a sword in each hand'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'squid',
      title: tr('Calamar samouraï', 'Samurai squid'),
      description: tr(
        "Un calamar crache de l'encre et brandit des sabres au bout de ses tentacules",
        'A squid spits ink and wields swords at the ends of its tentacles'
      ),
      ratio: 'landscape',
    },
  ],
}

export const ANIMATIONS: ArtworkCollection = {
  folderName: 'animations',
  video: true,
  artworks: [
    {
      fileName: 'sorcerer',
      title: 'Sorcerer',
      description: tr(
        'Dans une forêt, un sorcier frappe le sol de son bâton et disparaît, son chapeau retombe par terre',
        'In a forest, a wizard strikes the ground with his staff and vanishes, leaving his hat to fall to the ground'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'feur',
      title: 'Feur',
      description: tr(
        "Un poing s'ouvre sur le mot « feur » écrit dans la paume",
        'A fist opens to reveal the word "feur" written across the palm'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'glurp',
      title: 'Glurp',
      description: tr(
        "Un bonhomme tient un burger, le lance en l'air et l'avale d'un coup",
        'A character holds a burger, tosses it in the air and swallows it whole'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'hand',
      title: 'Hand',
      description: tr(
        "Une main dessinée au trait bleu s'ouvre doigt par doigt, puis se referme",
        'A hand drawn in blue lines opens finger by finger, then closes again'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'hey',
      title: 'Hey',
      description: tr(
        'Un bonhomme souriant lève la main pour saluer, puis la remet sur sa hanche',
        'A smiling character raises a hand to say hi, then puts it back on their hip'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'mascotte-croquis',
      title: tr('Mascotte La Table des Savoirs', 'La Table des Savoirs mascot'),
      description: tr(
        'Un livre ouvert à lunettes, un buzzer sur la tête, prend son élan et saute de joie',
        'An open book with glasses and a buzzer on its head crouches, then jumps for joy'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'mascotte-apparition',
      title: tr(
        'Mascotte La Table des Savoirs, apparition',
        'La Table des Savoirs mascot, entrance'
      ),
      description: tr(
        "Un livre ouvert à lunettes arrive en courant, fait un clin d'œil et le signe de la victoire, un cœur s'envole",
        'An open book with glasses runs in, winks and makes a peace sign as a heart floats away'
      ),
      ratio: 'portrait',
    },
  ],
}

export const STUDIES: ArtworkCollection = {
  folderName: 'studies',
  detail: { basePath: '/art/studies', routeName: 'study' },
  artworks: [
    {
      fileName: 'angry',
      title: tr('Des gens en colère', 'Angry people'),
      description: tr(
        'Huit visages en colère dessinés en rose, dont une reine à collerette et un homme qui hurle',
        'Eight angry faces drawn in pink, including a queen in a ruff and a man shouting'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'assassins',
      title: tr('Des assassins', 'Assassins'),
      description: tr(
        'Quatre assassins dessinés en rose : un tueur en costume, un ninja, un homme à capuche et un chasseur de primes en armure',
        'Four assassins drawn in pink: a hitman in a suit, a ninja, a hooded man and an armoured bounty hunter'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'bacon',
      title: tr('De la charcuterie', 'Cured meats'),
      description: tr(
        'Jambon, chapelet de saucisses, lard, pâté et rôtis ficelés, dessinés en rose',
        'Ham, a string of sausages, bacon, pâté and tied roasts, drawn in pink'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'bakers',
      title: tr('Des boulangers', 'Bakers'),
      description: tr(
        'Cinq boulangers dessinés en rose portent des pains géants, un plateau de viennoiseries, une pelle à four et une hotte de baguettes',
        'Five bakers drawn in pink carry giant loaves, a tray of pastries, an oven peel and a basket of baguettes'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'bonsais',
      title: tr('Des bonsaïs', 'Bonsai trees'),
      description: tr(
        'Bonsaïs de formes variées dessinés en rose, dont un en cascade et une forêt miniature en pot',
        'Bonsai trees of various shapes drawn in pink, including a cascading one and a tiny potted forest'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'cabbages',
      title: tr('Des choux', 'Cabbages'),
      description: tr(
        'Choux dessinés en rose : romanesco, pak-choï, chou-fleur, brocoli, chou chinois, choux de Bruxelles et chou frisé',
        'Cabbages drawn in pink: romanesco, pak choi, cauliflower, broccoli, napa cabbage, Brussels sprouts and savoy'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'cats',
      title: tr('Des chats', 'Cats'),
      description: tr(
        'Sept chats dessinés en rose : un tigré, un sphynx, un persan, un qui bâille et un qui dort contre sa pelote',
        'Seven cats drawn in pink: a tabby, a sphynx, a Persian, one yawning and one asleep with its ball of wool'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'crabs',
      title: tr('Des crabes', 'Crabs'),
      description: tr(
        'Crabes dessinés en rose, trapus ou tout en pattes, certains couverts de coquillages',
        'Crabs drawn in pink, some stocky, some all legs, some covered in shells'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'desserts',
      title: tr('Des desserts', 'Desserts'),
      description: tr(
        'Desserts dessinés en rose : coupe glacée, gâteau à étages, religieuse, macaron, éclair, croissant et taiyaki en forme de poisson',
        'Desserts drawn in pink: sundae, layer cake, cream puffs, macaron, eclair, croissant and fish-shaped taiyaki'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'detectives',
      title: tr('Des détectives', 'Detectives'),
      description: tr(
        "Détectives dessinés en rose : un homme en imperméable, un renard à la pipe et un inspecteur robot armé d'une loupe",
        'Detectives drawn in pink: a man in a trench coat, a fox with a pipe and a robot inspector with a magnifying glass'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'dogs',
      title: tr('Des chiens', 'Dogs'),
      description: tr(
        'Chiens dessinés en rose : un bobtail à longs poils, un caniche toiletté, un teckel et un gros chien qui aboie',
        'Dogs drawn in pink: a long-haired sheepdog, a groomed poodle, a dachshund and a big barking dog'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'engines',
      title: tr('Des engins de chantier', 'Construction vehicles'),
      description: tr(
        'Engins de chantier dessinés en rose : un camion-benne, une chargeuse, un bulldozer et un chariot élévateur',
        'Construction vehicles drawn in pink: a dump truck, a loader, a bulldozer and a forklift'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'fair',
      title: tr('Des américains', 'Americans'),
      description: tr(
        "Sept portraits d'Américains dessinés en rose, avec casquettes, barbes, lunettes noires et énormes frisures",
        'Seven portraits of Americans drawn in pink, with caps, beards, sunglasses and huge curly hair'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'far-west',
      title: tr('Le Far West', 'The Wild West'),
      description: tr(
        "Cow-boys et hors-la-loi dessinés en rose, entourés d'un revolver, d'un cactus, d'un crâne de vache et d'une étoile de shérif",
        "Cowboys and outlaws drawn in pink, with a revolver, a cactus, a cow skull and a sheriff's star around them"
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'fighters',
      title: tr('Des combattants', 'Fighters'),
      description: tr(
        'Combattants dessinés en rose : un boxeur, un lutteur masqué, un boxeur thaï, un sumo et un judoka',
        'Fighters drawn in pink: a boxer, a masked wrestler, a Thai boxer, a sumo wrestler and a judoka'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ghosts',
      title: tr('Des fantômes', 'Ghosts'),
      description: tr(
        'Fantômes dessinés en rose : un drap immense, un autre qui vole, un enchaîné et une fumée au visage hurlant',
        'Ghosts drawn in pink: a very tall sheet, a flying one, one in chains and a cloud of smoke with a screaming face'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'grannies',
      title: tr('Des grand-mères', 'Grannies'),
      description: tr(
        "Grand-mères dessinées en rose : l'une fait du yoga, une autre tricote avec ses chats, une troisième promène son chien",
        'Grannies drawn in pink: one does yoga, one knits with her cats, another walks her dog'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'hats',
      title: tr('Des chapeaux', 'Hats'),
      description: tr(
        'Chapeaux dessinés en rose : chapeau de shérif, haut-de-forme, béret, fez, chapka, bonnet et casquette à canettes',
        'Hats drawn in pink: sheriff hat, top hat, beret, fez, ushanka, beanie and a drinking cap with two cans'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'kaijus',
      title: tr('Des kaijus', 'Kaiju'),
      description: tr(
        'Monstres géants dessinés en rose : Godzilla et son souffle, un papillon géant, un dragon à trois têtes et un Godzilla robot',
        'Giant monsters drawn in pink: Godzilla using his breath, a giant moth, a three-headed dragon and a robot Godzilla'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'knights',
      title: tr('Des chevaliers', 'Knights'),
      description: tr(
        "Quatre chevaliers en armure dessinés en rose : l'un drapé dans une cape, un autre au ventre rond, une masse sur l'épaule",
        'Four armoured knights drawn in pink: one wrapped in a cloak, another with a round belly and a mace on his shoulder'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'lighthouses',
      title: tr('Des phares', 'Lighthouses'),
      description: tr(
        "Phares dessinés en rose : l'un pris dans une vague, un autre en planches, un troisième attaqué par une pieuvre",
        'Lighthouses drawn in pink: one caught in a wave, one built from planks, another attacked by an octopus'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'lord-of-the-rings',
      title: tr('Le Seigneur des Anneaux', 'The Lord of the Rings'),
      description: tr(
        'Gollum, Elrond, quatre hobbits, un nain et un rôdeur à capuche qui fume la pipe, dessinés en rose',
        'Gollum, Elrond, four hobbits, a dwarf and a hooded ranger smoking a pipe, drawn in pink'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'magicians',
      title: tr('Des magiciens', 'Wizards'),
      description: tr(
        'Magiciens dessinés en rose : une sorcière, un vieux mage à barbe, un génie à turban et un prestidigitateur',
        'Magicians drawn in pink: a witch, an old bearded wizard, a genie in a turban and a stage magician'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'mushrooms',
      title: tr('Des champignons', 'Mushrooms'),
      description: tr(
        'Une douzaine de champignons dessinés en rose : chapeaux ronds, plats, pointus ou alvéolés, avec un petit escargot',
        'A dozen mushrooms drawn in pink, with round, flat, pointed or honeycombed caps, and a small snail'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'natives',
      title: tr('Des amérindiens', 'Native Americans'),
      description: tr(
        "Quatre portraits d'Amérindiens dessinés en rose, dont un chef à grande coiffe de plumes, et un tomahawk",
        'Four portraits of Native Americans drawn in pink, including a chief in a large feather headdress, and a tomahawk'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'phantom-menace',
      title: tr('De la Menace Fantôme', 'The Phantom Menace'),
      description: tr(
        'Les héros de La Menace fantôme dessinés en rose : Dark Maul et son double sabre, Qui-Gon, Obi-Wan, Anakin et Amidala',
        'Characters from The Phantom Menace drawn in pink: Darth Maul with his double lightsaber, Qui-Gon, Obi-Wan, Anakin and Amidala'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'pigs',
      title: tr('Des cochons', 'Pigs'),
      description: tr(
        'Cochons habillés dessinés en rose : un jardinier, un boxeur, une dame qui fume et trois cochons cachés sous un même manteau',
        'Dressed-up pigs drawn in pink: a gardener, a boxer, a lady smoking and three pigs hidden under one coat'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'pirates',
      title: tr('Des pirates', 'Pirates'),
      description: tr(
        'Quatre pirates dessinés en rose : un capitaine à crochet, un homme-pieuvre, un barbu et Luffy aux membres élastiques',
        'Four pirates drawn in pink: a captain with a hook, an octopus man, a bearded man and Luffy with his stretchy limbs'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'plants',
      title: tr('Des plantes', 'Plants'),
      description: tr(
        "Plantes d'intérieur en pot dessinées en rose : caoutchouc, monstera, fougère, cactus et plante grasse suspendue",
        'Potted houseplants drawn in pink: rubber plant, monstera, fern, cactus and a hanging succulent'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'sandwiches',
      title: tr('Des sandwichs', 'Sandwiches'),
      description: tr(
        'Sandwichs dessinés en rose : club, baguette, bagel, hot-dog, taco, wrap, onigiri et un burger à plusieurs étages',
        'Sandwiches drawn in pink: club, baguette, bagel, hot dog, taco, wrap, onigiri and a towering burger'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'skate',
      title: tr('Du skate', 'Skateboarding'),
      description: tr(
        'Quatre skateurs dessinés en rose, dont une fille assise sur un longboard avec ses livres et son chien',
        'Four skateboarders drawn in pink, including a girl sitting on a longboard with her books and dog'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'tatoo',
      title: tr('Des tatoués', 'Tattooed people'),
      description: tr(
        'Personnes tatouées dessinées en rose : un couple polynésien, deux yakuzas et un vieil homme qui montre son bras',
        'Tattooed people drawn in pink: a Polynesian couple, two yakuza and an old man showing his arm'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'tennis',
      title: tr('Du tennis', 'Tennis'),
      description: tr(
        'Joueurs de tennis dessinés en rose : une joueuse à longues jambes, deux colosses et une furie accroupie avec sa raquette',
        'Tennis players drawn in pink: a long-legged woman, two giants and a furious player crouching with a racket'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'tools',
      title: tr('Des outils', 'Tools'),
      description: tr(
        'Outils dessinés en rose : scie, perceuse, enclume, marteau, tournevis, clé à molette, niveau à bulle et coupe-boulons',
        'Tools drawn in pink: saw, drill, anvil, hammer, screwdriver, adjustable wrench, spirit level and bolt cutters'
      ),
      ratio: 'landscape',
    },
  ],
}

export const CHARACTERS: ArtworkCollection = {
  folderName: 'characters',
  detail: { basePath: '/art/characters', routeName: 'character' },
  artworks: [
    {
      fileName: 'ant',
      title: 'Salahzhar',
      description: tr(
        'Une créature mi-homme mi-fourmi, en turban et pagne turquoise, tient un grand bâton devant un fond doré',
        'A half-man, half-ant creature in a turquoise turban and loincloth holds a tall staff against a golden background'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'cars',
      title: 'Rusty',
      description: tr(
        'Un monster truck violet à flammes jaunes sourit de toutes ses dents baguées, un crâne à cornes sur la calandre',
        'A purple monster truck with yellow flames grins with braces on its teeth and a horned skull on its grille'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'chainsaw',
      title: tr('Tronchatonneuse', 'Chainpaw'),
      description: tr(
        'Un félin en salopette et grosses chaussures brandit une tronçonneuse dans chaque main',
        'A wild cat in overalls and big boots brandishes a chainsaw in each hand'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'dandelion',
      title: 'Volgar',
      description: tr(
        'Dans une forêt, un barbare au casque à cornes regarde tendrement un pissenlit, son épée à la main',
        'In a forest, a barbarian in a horned helmet gazes fondly at a dandelion, sword in hand'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'et',
      title: 'X-124-BG',
      description: tr(
        'Un extraterrestre vert à cornes et à queue tient un sceptre, debout sur une planète rouge',
        'A green alien with horns and a tail holds a sceptre, standing on a red planet'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'farmer',
      title: 'Richard',
      description: tr(
        "Un fermier en chemise à carreaux et grand chapeau serre des légumes dans ses bras, dessiné à l'encre noire",
        'A farmer in a checked shirt and large hat hugs an armful of vegetables, drawn in black ink'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'forge',
      title: tr('Forgeron', 'Blacksmith'),
      description: tr(
        "Un forgeron à moustache rousse examine une lame chauffée à blanc au bout de sa pince, un marteau dans l'autre main",
        'A blacksmith with a red moustache inspects a white-hot blade in his tongs, a hammer in his other hand'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'harry',
      title: 'Harry',
      description: tr(
        'Harry Potter, une chouette sur le bras, devant un train sur un viaduc ; texte « Harry Potter & the Philosopher Stone »',
        'Harry Potter with an owl on his arm, a train on a viaduct behind him; text reads "Harry Potter & the Philosopher Stone"'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'hagrid',
      title: 'Hagrid',
      description: tr(
        'Hagrid sous un parapluie, une lanterne à la main, avec son chien ; texte « Harry Potter & the Chamber of Secrets »',
        'Hagrid under an umbrella, holding a lantern, with his dog; text reads "Harry Potter & the Chamber of Secrets"'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'jacko',
      title: 'Jack-o',
      description: tr(
        'Un personnage à tête de citrouille, écouteurs aux oreilles, boit un bubble tea en regardant son téléphone',
        'A pumpkin-headed character wearing earbuds drinks bubble tea while looking at a phone'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'kombat',
      title: 'Fatal K',
      description: tr(
        "Un monstre musclé à tête de mort couronnée tient un os géant dans une main, l'autre finit en griffes",
        'A muscular monster with a crowned skull for a head holds a giant bone in one hand, the other ends in claws'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'lovegirl',
      title: 'Love Girl',
      description: tr(
        "Une fille à frange et gros nœud, l'air blasé, les mains sur son sac banane, devant un grand cœur rouge",
        'A girl with a fringe and a big bow, looking bored, hands on her belt bag, in front of a large red heart'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'luchalibre',
      title: 'Los hermanos',
      description: tr(
        "Un catcheur masqué géant porte sur l'épaule son frère minuscule, avec le même masque, sur fond jaune",
        'A giant masked wrestler carries his tiny brother, in the same mask, on his shoulder, on a yellow background'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'oktoberfest',
      title: 'Octo Berfest',
      description: tr(
        'Une pieuvre rouge en tenue bavaroise tient une chope de bière et des bretzels',
        'A red octopus in Bavarian clothes holds a beer mug and pretzels'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'perfume',
      title: tr('Le parfumeur', 'The perfumer'),
      description: tr(
        'Un petit homme à grosses lunettes ouvre son manteau, rempli de flacons de parfum lumineux',
        'A small man with thick glasses opens his coat to reveal glowing perfume bottles'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'pigbot',
      title: 'Pigbot',
      description: tr(
        "Un cochon pilote un robot armé d'un bouclier et d'un pistolet électrique",
        'A pig pilots a robot armed with a shield and an electric gun'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'pirate',
      title: 'R4CKH4M',
      description: tr(
        'Un robot pirate rond, avec un crochet, une jambe de bois et un canon fumant, porte un coffre en guise de tête',
        'A round pirate robot with a hook, a wooden leg and a smoking cannon has a treasure chest for a head'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'tournesol',
      title: 'Triphon',
      description: tr(
        "Le professeur Tournesol court en agitant son pendule, son chapeau vert s'envole",
        'Professor Calculus runs along swinging his pendulum as his green hat flies off'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'vlad',
      title: 'Vlad',
      description: tr(
        'Un vampire en maillot de bain et lunettes de soleil bronze dans son cercueil au bord de la mer, un cocktail à la main',
        'A vampire in swim shorts and sunglasses sunbathes in his coffin by the sea, cocktail in hand'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'yellow',
      title: tr('Monsieur jaune', 'Mister Yellow'),
      description: tr(
        'Un homme à larges épaules, en pull jaune et chapeau à plume, tient un parapluie fermé',
        'A broad-shouldered man in a yellow jumper and feathered hat holds a closed umbrella'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'king',
      title: tr('Roi', 'King'),
      description: tr(
        "Portrait d'un vieux roi à barbe blanche, l'air blasé, avec une couronne d'or sertie de pierres",
        'Portrait of an old king with a white beard and a bored look, wearing a gold crown set with gems'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'knight',
      title: tr('Chevalier', 'Knight'),
      description: tr(
        "Portrait d'un chevalier souriant sous la visière de son casque à plumes roses",
        'Portrait of a knight smiling under the visor of a helmet with pink feathers'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'peasant',
      title: tr('Paysan', 'Peasant'),
      description: tr(
        "Portrait d'un paysan roux coiffé au bol, la bouche ouverte sur deux grandes dents",
        'Portrait of a red-haired peasant with a bowl cut, mouth open to show two big teeth'
      ),
      ratio: 'portrait',
    },
  ],
}

export const ONCE_UPON_A_TIME_IN_FRONTEND: ArtworkCollection = {
  folderName: 'once-upon-a-time-in-frontend',
  artworks: [
    {
      fileName: 'once-upon-05',
      title: 'once upon a time in frontend - slide 5',
      description: tr(
        'Vieux livre en cuir au titre doré « The Backbutton, There and back again », où « back » est barré et remplacé par « front »',
        'Old leather book with the gold title "The Backbutton, There and back again", "back" crossed out and replaced with "front"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-01',
      title: 'once upon a time in frontend - slide 1',
      description: tr(
        'Page de manuscrit enluminé : un chevalier en armure et le texte « Once upon a time there was a backend engineer »',
        'Illuminated manuscript page with a knight in armour and the text "Once upon a time there was a backend engineer"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-09',
      title: 'once upon a time in frontend - slide 9',
      description: tr(
        'Page de manuscrit enluminé avec la question « Should I create a new repository? »',
        'Illuminated manuscript page asking "Should I create a new repository?"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-02',
      title: 'once upon a time in frontend - slide 2',
      description: tr(
        "Manuscrit titré « Monorepo » : un château bleu dont chaque tour porte le nom d'une application, comme « Front apps »",
        'Manuscript titled "Monorepo": a blue castle where each tower is named after an application, such as "Front apps"'
      ),
      ratio: 'landscape',
    },

    {
      fileName: 'once-upon-07',
      title: 'once upon a time in frontend - slide 7',
      description: tr(
        'Un magicien lit un grimoire, avec la quête : « create the magical backbutton to save Backmarket from the terrible red numbers »',
        'A wizard reads a spellbook; the quest: "create the magical backbutton to save Backmarket from the terrible red numbers"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-04',
      title: 'once upon a time in frontend - slide 4',
      description: tr(
        'Un magicien montre une montagne à un chevalier, avec le texte « And so began their noble quest for frontend knowledge »',
        'A wizard points a knight towards a mountain, with the text "And so began their noble quest for frontend knowledge"'
      ),
      ratio: 'landscape',
    },

    {
      fileName: 'once-upon-08',
      title: 'once upon a time in frontend - slide 8',
      description: tr(
        'Page de manuscrit enluminé avec la question « What should it look like? »',
        'Illuminated manuscript page asking "What should it look like?"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-06',
      title: 'once upon a time in frontend - slide 6',
      description: tr(
        'Manuscrit titré « Figma, the design » : un peintre de la Renaissance peint un bouton « Click me » sur son chevalet',
        'Manuscript titled "Figma, the design": a Renaissance painter paints a "Click me" button on his easel'
      ),
      ratio: 'landscape',
    },

    {
      fileName: 'once-upon-03',
      title: 'once upon a time in frontend - slide 3',
      description: tr(
        'Page de manuscrit enluminé avec la question « How can I monitor my app? »',
        'Illuminated manuscript page asking "How can I monitor my app?"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'once-upon-10',
      title: 'once upon a time in frontend - slide 10',
      description: tr(
        'Manuscrit titré « Monitoring and tracking » : deux yeux fixent une boule de cristal où flotte un bouton « Click me »',
        'Manuscript titled "Monitoring and tracking": two eyes stare at a crystal ball with a "Click me" button floating inside'
      ),
      ratio: 'landscape',
    },
  ],
}

export const LETS_BUILD_A_LIGHTHOUSE_SLIDES: ArtworkCollection = {
  folderName: 'lets-build-a-lighthouse',
  artworks: [
    {
      fileName: 'lighthouse-01',
      title: "let's build a lighthouse - slide 1",
      description: tr(
        "Des dizaines de têtes de pirates sur un ponton, sous un plan de phare « Let's build a lighthouse! » et un QR code « Join the crew! »",
        'Dozens of pirate heads on a dock, under a blueprint reading "Let\'s build a lighthouse!" and a QR code, "Join the crew!"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'lighthouse-02',
      title: "let's build a lighthouse - slide 2",
      description: tr(
        'Parchemin « CLS, Cumulative Layout Shift, 25% : Unexpected movement during loading », avec une jauge dans le rouge à 0.35',
        'Parchment reading "CLS, Cumulative Layout Shift, 25%: Unexpected movement during loading", with a gauge in the red at 0.35'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'lighthouse-03',
      title: "let's build a lighthouse - slide 3",
      description: tr(
        'Deux affiches clouées au bois : « Option A, Content, Control what you own » et « Option B, Ads, Tame the injected »',
        'Two posters nailed to wood: "Option A, Content, Control what you own" and "Option B, Ads, Tame the injected"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'lighthouse-04',
      title: "let's build a lighthouse - slide 4",
      description: tr(
        'Une pieuvre, un crabe et une mouette sur un grand panneau en bois « Welcome to BlackMarket, open »',
        'An octopus, a crab and a seagull on a large wooden sign reading "Welcome to BlackMarket, open"'
      ),
      ratio: 'landscape',
    },
  ],
}

export const LETS_BUILD_A_LIGHTHOUSE_VOTES: ArtworkCollection = {
  folderName: 'lets-build-a-lighthouse',
  artworks: [
    {
      fileName: 'lighthouse-vote-01',
      title: "let's build a lighthouse - vote 1",
      description: tr(
        "Accueil sur téléphone : le plan du phare « Let's build a lighthouse! », un champ « Your name » et un bouton « Join the crew »",
        'Phone home screen: the "Let\'s build a lighthouse!" blueprint, a "Your name" field and a "Join the crew" button'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'lighthouse-vote-02',
      title: "let's build a lighthouse - vote 2",
      description: tr(
        "Création du pirate « Flo », avec bandeau sur l'œil et bandana : choix du genre et de la couleur de peau, bouton « Randomize »",
        'Creating the pirate "Flo", with an eye patch and bandana: gender and skin colour choices, and a "Randomize" button'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'lighthouse-vote-03',
      title: "let's build a lighthouse - vote 3",
      description: tr(
        'Écran de vote : deux parchemins au choix, « Content, Control what you own » et « Ads, Tame the injected »',
        'Voting screen with two parchments to choose from: "Content, Control what you own" and "Ads, Tame the injected"'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'lighthouse-vote-04',
      title: "let's build a lighthouse - vote 4",
      description: tr(
        'Portrait du pirate « Flo » et message « Thanks for your vote! The captain will let you know about the next vote! »',
        'Portrait of the pirate "Flo" and the message "Thanks for your vote! The captain will let you know about the next vote!"'
      ),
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
  artworks: [
    {
      fileName: 'haute-tour-intro',
      title: tr("la haute tour - l'introduction", 'la haute tour - the introduction'),
      description: tr(
        'Un inconnu à capuche et défenses de morse accueille le joueur au pied de la tour : « Tiens. Encore un. »',
        'A hooded stranger with walrus tusks greets the player at the foot of the tower: "Tiens. Encore un."'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-question',
      title: tr('la haute tour - une question', 'la haute tour - a question'),
      description: tr(
        'Une question sur une harpiste dans un cadre doré, sur fond de ciel, avec le champ « Ta réponse » et le bouton « Valider »',
        'A question about a harpist in a golden frame against the sky, with the field "Ta réponse" and the button "Valider"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-mimic',
      title: tr('la haute tour - le mimic', 'la haute tour - the mimic'),
      description: tr(
        "Un coffre à dents et longue langue, avec le texte « Oh non, ce coffre contenait un mimic qui t'a attaqué ! »",
        'A chest with teeth and a long tongue, with the text "Oh non, ce coffre contenait un mimic qui t\'a attaqué !"'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-volumen',
      title: tr('la haute tour - le volumen', 'la haute tour - the scroll'),
      description: tr(
        'Parchemin « Volumen » : à gauche la liste des questions à revoir, à droite la réponse à la question choisie',
        'Parchment titled "Volumen": questions to review on the left, the answer to the selected one on the right'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-grimoire',
      title: tr('la haute tour - le grimoire', 'la haute tour - the spellbook'),
      description: tr(
        'Livre ouvert « Grimoire » : des symboles colorés à gauche, le sort « Vitalité » et ses deux effets à droite',
        'Open book titled "Grimoire": coloured symbols on the left, the "Vitalité" spell and its two effects on the right'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'haute-tour-porte',
      title: tr('la haute tour - la porte de la lune', 'la haute tour - the moon door'),
      description: tr(
        '« Porte de la Lune » : une porte bleue à deux serrures entourée des phases de la lune, avec deux squelettes devant',
        '"Porte de la Lune": a blue door with two locks surrounded by the phases of the moon, two skeletons lying in front'
      ),
      ratio: 'landscape',
    },
  ],
}

export const AHOY_SCREENSHOTS: ArtworkCollection = {
  folderName: 'ahoy',
  artworks: [
    {
      fileName: 'ahoy-placement',
      title: tr('ahoy - la phase de placement', 'ahoy - placing the fleet'),
      description: tr(
        "« Phase de placement » : des bateaux en pièces d'or sur une grille, le dernier reste à poser depuis un coffre rouge",
        '"Phase de placement": ships made of gold coins on a grid, with the last one still to be placed from a red chest'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-flotte',
      title: tr('ahoy - la flotte placée', 'ahoy - the fleet in place'),
      description: tr(
        "« Phase de placement » : les cinq bateaux en pièces d'or sont sur la grille, le bouton « À l'abordage ! » est actif",
        '"Phase de placement": all five gold coin ships are on the grid and the "À l\'abordage !" button is active'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-combat',
      title: tr('ahoy - le début du combat', 'ahoy - the start of the battle'),
      description: tr(
        '« Combat ! » : la grille de tir encore vide face à Simple Sam, 20 points partout',
        '"Combat !": the firing grid is still empty against Simple Sam, 20 points each'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-reglages',
      title: tr('ahoy - les paramètres', 'ahoy - the settings'),
      description: tr(
        "Fenêtre « Paramètres » par-dessus l'accueil : langue, anglais ou français, et plein écran",
        '"Paramètres" window over the home screen: language, English or French, and full screen'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-adversaire',
      title: tr('ahoy - le prochain adversaire', 'ahoy - the next opponent'),
      description: tr(
        "« Prochain adversaire » : la fiche de Simple Sam et son avis de recherche à 500 £, il porte une poule sur l'épaule",
        '"Prochain adversaire": Simple Sam\'s profile and his £500 wanted poster, with a hen on his shoulder'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-combat-avance',
      title: tr('ahoy - le combat', 'ahoy - the battle'),
      description: tr(
        '« Combat ! » : des tirs manqués en bleu et trois touches sur la grille, 19 points contre 17 pour Simple Sam',
        '"Combat !": missed shots in blue and three hits on the grid, 19 points against 17 for Simple Sam'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-bureau',
      title: tr("ahoy - le bureau d'aventurier", "ahoy - the adventurer's desk"),
      description: tr(
        "Bureau de pirate vu de haut : deux parchemins vierges entourés d'une boussole, d'un collier, de pièces et d'un sabre",
        "A pirate's desk seen from above: two blank parchments surrounded by a compass, a necklace, coins and a sword"
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ahoy-bureau-anime',
      title: tr("ahoy - le bureau d'aventurier animé", "ahoy - the adventurer's desk, animated"),
      description: tr(
        'Le bureau de pirate change de décor autour des parchemins : os et lueur verte, flammes, plumes et œuf, puis sabre',
        "The pirate's desk changes around the parchments: bones and green glow, flames, feathers and an egg, then a sword"
      ),
      ratio: 'landscape',
      video: true,
    },
    {
      fileName: 'ahoy-pipe',
      title: tr('ahoy - le fumeur de pipe', 'ahoy - the pipe smoker'),
      description: tr(
        "Portrait d'un homme à moustache rousse et béret qui fume la pipe, des bâtons de dynamite en bandoulière",
        'Portrait of a man with a red moustache and beret smoking a pipe, sticks of dynamite across his chest'
      ),
      ratio: 'landscape',
    },
  ],
}

export const REFURBISHED_SCREENSHOTS: ArtworkCollection = {
  folderName: 'refurbished',
  artworks: [
    {
      fileName: 'refurbished-menu',
      title: tr('refurbished - le menu', 'refurbished - the menu'),
      description: tr(
        'Écran titre jaune « Refurbished! An Overcooked! tribute », avec les boutons « Play » et « Leaderboard »',
        'Yellow title screen reading "Refurbished! An Overcooked! tribute", with "Play" and "Leaderboard" buttons'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-reparation',
      title: tr('refurbished - la réparation', 'refurbished - the repair'),
      description: tr(
        'Dans un atelier vu de haut, un cochon et un crocodile réparent chacun une pièce de téléphone sur un établi',
        'In a workshop seen from above, a pig and a crocodile each repair a phone part at a workbench'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-transport',
      title: tr('refurbished - le transport', 'refurbished - the transport'),
      description: tr(
        "Dans l'atelier, le cochon dépose une pièce sur la machine d'assemblage, le crocodile court en chercher une autre",
        'In the workshop, the pig drops a part at the assembly machine while the crocodile runs to fetch another'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-livraison',
      title: tr('refurbished - la livraison', 'refurbished - the delivery'),
      description: tr(
        "Le cochon livre le premier téléphone sur le tapis de sortie : le score passe à 67 et deux commandes s'affichent",
        'The pig delivers the first phone at the exit belt: the score goes up to 67 and two new orders appear'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-buddy',
      title: tr('refurbished - le choix du personnage', 'refurbished - choosing a character'),
      description: tr(
        'Écran « Pick your Buddy » : un cochon et un crocodile en casquette Back Market, un pour chaque manette',
        '"Pick your Buddy" screen: a pig and a crocodile in Back Market caps, one for each controller'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'refurbished-mission',
      title: tr('refurbished - la mission', 'refurbished - the mission'),
      description: tr(
        'Écran « Your mission » : prendre une pièce, la réparer, la poser dans la machine, puis emballer le téléphone',
        '"Your mission" screen: pick up a part, repair it, drop it in the machine, then pack the phone'
      ),
      ratio: 'landscape',
    },
  ],
}

export const ISO_POTAGER_SCREENSHOTS: ArtworkCollection = {
  folderName: 'iso-potager',
  artworks: [
    {
      fileName: 'potager-titre',
      title: tr("iso-potager - l'écran titre", 'iso-potager - the title screen'),
      description: tr(
        'Écran titre « Créez le potager de vos rêves ! », avec un potager au printemps et deux choix : construire ou hasard',
        'Title screen "Créez le potager de vos rêves !", with a garden in spring and two choices: build one or get a random one'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'potager-pose',
      title: tr("iso-potager - la pose d'un carré", 'iso-potager - placing a bed'),
      description: tr(
        'Éditeur : un carré de courgettes en transparence suit la souris, à côté de la mare et des carrés déjà plantés',
        'Editor: a see-through zucchini bed follows the mouse, next to the pond and the beds already planted'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'potager-carres',
      title: tr('iso-potager - les carrés vus de près', 'iso-potager - the beds up close'),
      description: tr(
        'En automne, des carrés vus de près : tomates dans leur treillis de bois, citrouilles et aubergines devant la porte rouge',
        'Beds up close in autumn: tomatoes in wooden trellises, pumpkins and eggplants in front of the red door'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'potager-ete',
      title: tr('iso-potager - le potager en été', 'iso-potager - the garden in summer'),
      description: tr(
        "Le potager n° 7 en été : l'herbe est dorée, 126 cases plantées entourent la maison et la mare",
        'Garden no. 7 in summer: golden grass, and 126 planted cells around the house and the pond'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'potager-editeur',
      title: tr("iso-potager - l'éditeur en action", 'iso-potager - the editor in action'),
      description: tr(
        'Sur un terrain vide, la souris pose la maison, le portail et la mare, puis trace six carrés de légumes',
        'On an empty plot, the mouse places the house, the gate and the pond, then draws six vegetable beds'
      ),
      ratio: 'landscape',
      video: true,
    },
    {
      fileName: 'potager-saisons',
      title: tr('iso-potager - les quatre saisons', 'iso-potager - the four seasons'),
      description: tr(
        "Le même potager passe du printemps à l'été, à l'automne puis à l'hiver : une onde part de la maison et change le décor",
        'The same garden goes from spring to summer, autumn and winter: a wave spreads from the house and changes the scenery'
      ),
      ratio: 'landscape',
      video: true,
    },
    {
      fileName: 'potager-nuit',
      title: tr('iso-potager - la nuit tombe', 'iso-potager - night falls'),
      description: tr(
        "La nuit tombe sur le potager en été pendant que la vue tourne : les fenêtres et les lanternes s'allument",
        'Night falls on the garden in summer as the view turns: the windows and the lanterns light up'
      ),
      ratio: 'landscape',
      video: true,
    },
    {
      fileName: 'potager-automne',
      title: tr('iso-potager - le potager en automne', 'iso-potager - the garden in autumn'),
      description: tr(
        'Le potager n° 7 en automne : feuillages orange et rouges, herbe rousse autour du muret',
        'Garden no. 7 in autumn: orange and red foliage, russet grass around the wall'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'potager-hiver',
      title: tr('iso-potager - le potager en hiver', 'iso-potager - the garden in winter'),
      description: tr(
        'Le potager n° 7 en hiver : neige sur le toit et le muret, arbres nus, mare gelée',
        'Garden no. 7 in winter: snow on the roof and the wall, bare trees, frozen pond'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'potager-hiver-nuit',
      title: tr('iso-potager - une nuit en hiver', 'iso-potager - a winter night'),
      description: tr(
        "Nuit d'hiver sur le potager : la neige est bleue, une fenêtre de la maison est éclairée",
        'Winter night over the garden: the snow is blue and a window of the house is lit'
      ),
      ratio: 'landscape',
    },
  ],
}

export const LA_TABLE_DES_SAVOIRS_THEMES: ArtworkCollection = {
  folderName: 'la-table-des-savoirs',
  artworks: [
    {
      fileName: 'theme-classique',
      title: tr(
        'Mascotte La Table des Savoirs - thème Classique',
        'La Table des Savoirs mascot - Classic theme'
      ),
      description: tr(
        "La mascotte drapée dans une toge rouge et blanche tient un crâne, à côté d'une amphore",
        'The mascot, draped in a red and white toga, holds a skull next to an amphora'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-cinema-et-tv',
      title: tr(
        'Mascotte La Table des Savoirs - thème Cinéma et TV',
        'La Table des Savoirs mascot - Film and TV theme'
      ),
      description: tr(
        'La mascotte barbue, en chapeau noir, tient une caméra et un sabre laser, un pot de pop-corn renversé à ses pieds',
        'The mascot, bearded and in a black hat, holds a film camera and a lightsaber, with spilled popcorn at its feet'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-musique',
      title: tr(
        'Mascotte La Table des Savoirs - thème Musique',
        'La Table des Savoirs mascot - Music theme'
      ),
      description: tr(
        'La mascotte en lunettes étoiles et gros casque audio tient un micro et une guitare, entourée de notes',
        'The mascot in star glasses and big headphones holds a microphone and a guitar, surrounded by music notes'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-web-et-jeu-video',
      title: tr(
        'Mascotte La Table des Savoirs - thème Web et Jeu Vidéo',
        'La Table des Savoirs mascot - Web and Video Games theme'
      ),
      description: tr(
        "La mascotte en casquette de Luigi et chemise à fleurs tient des pièces de Tetris, à côté d'une Poké Ball",
        'The mascot in a Luigi cap and flowery shirt holds Tetris pieces, next to a Poké Ball'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-sport',
      title: tr(
        'Mascotte La Table des Savoirs - thème Sport',
        'La Table des Savoirs mascot - Sports theme'
      ),
      description: tr(
        'La mascotte crie, les joues peintes, avec une main géante en mousse, une raquette et un ballon sous le pied',
        'The mascot cheers with painted cheeks, a giant foam hand, a racket and a ball under its foot'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-sciences',
      title: tr(
        'Mascotte La Table des Savoirs - thème Sciences',
        'La Table des Savoirs mascot - Science theme'
      ),
      description: tr(
        'La mascotte moustachue tire la langue comme Einstein, une équerre et une fiole verte dans les mains',
        'The mascot, with a moustache, sticks out its tongue like Einstein, holding a set square and a green flask'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-plantes-et-animaux',
      title: tr(
        'Mascotte La Table des Savoirs - thème Plantes & Animaux',
        'La Table des Savoirs mascot - Plants & Animals theme'
      ),
      description: tr(
        'La mascotte en bottes boueuses porte une plante en pot, deux perroquets perchés sur elle',
        'The mascot in muddy boots carries a potted plant, with two parrots perched on it'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-histoire',
      title: tr(
        'Mascotte La Table des Savoirs - thème Histoire',
        'La Table des Savoirs mascot - History theme'
      ),
      description: tr(
        'La mascotte en costume de Napoléon, bicorne sur la tête, glisse une main dans sa veste',
        'The mascot dressed as Napoleon, wearing a bicorne hat, slips a hand inside its jacket'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-geographie',
      title: tr(
        'Mascotte La Table des Savoirs - thème Géographie',
        'La Table des Savoirs mascot - Geography theme'
      ),
      description: tr(
        'La mascotte en tenue de randonnée, sac au dos et sandales, agite des drapeaux de plusieurs pays',
        'The mascot dressed as a hiker, with backpack and sandals, waves flags from several countries'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-autres',
      title: tr(
        'Mascotte La Table des Savoirs - thème Autres',
        'La Table des Savoirs mascot - Other theme'
      ),
      description: tr(
        'La mascotte lit un journal grand ouvert, entre un dictionnaire coréen et un boulier',
        'The mascot reads a wide-open newspaper, between a Korean dictionary and an abacus'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'theme-noel',
      title: tr(
        'Mascotte La Table des Savoirs - thème Noël',
        'La Table des Savoirs mascot - Christmas theme'
      ),
      description: tr(
        'La mascotte en Père Noël, avec bonnet et barbe blanche, se tient entre deux cadeaux',
        'The mascot as Santa Claus, with hat and white beard, stands between two presents'
      ),
      ratio: 'portrait',
    },
  ],
}

export const LA_TABLE_DES_SAVOIRS_POSITIONS: ArtworkCollection = {
  folderName: 'la-table-des-savoirs',
  artworks: [
    {
      fileName: 'position-neutre',
      title: tr(
        'Mascotte La Table des Savoirs - position neutre',
        'La Table des Savoirs mascot - neutral pose'
      ),
      description: tr(
        'La mascotte, un livre bleu ouvert à lunettes avec un buzzer rouge sur la tête, sourit les bras le long du corps',
        'The mascot, an open blue book with glasses and a red buzzer on its head, smiles with its arms by its sides'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'position-bras-leves',
      title: tr(
        'Mascotte La Table des Savoirs - position bras levés',
        'La Table des Savoirs mascot - arms up'
      ),
      description: tr(
        'La mascotte, livre bleu à lunettes et buzzer rouge, lève les deux mains en souriant',
        'The mascot, a blue book with glasses and a red buzzer, raises both hands and smiles'
      ),
      ratio: 'portrait',
    },
    {
      fileName: 'position-bras-sur-la-taille',
      title: tr(
        'Mascotte La Table des Savoirs - position bras sur la taille',
        'La Table des Savoirs mascot - hands on hips'
      ),
      description: tr(
        'La mascotte, livre bleu à lunettes et buzzer rouge, sourit fièrement les mains sur les hanches',
        'The mascot, a blue book with glasses and a red buzzer, smiles proudly with its hands on its hips'
      ),
      ratio: 'portrait',
    },
  ],
}

export const LA_TABLE_DES_SAVOIRS_RECHERCHES: ArtworkCollection = {
  folderName: 'la-table-des-savoirs',
  artworks: [
    tr(
      "Premiers croquis roses de la mascotte : une quinzaine de livres à buzzer, avec ou sans lunettes, près d'un homme à lunettes",
      'First pink sketches of the mascot: about fifteen books with buzzers, with or without glasses, near a man in glasses'
    ),
    tr(
      'Douze croquis roses de la mascotte, avec des lunettes de toutes les tailles',
      'Twelve pink sketches of the mascot, with glasses of every size'
    ),
    tr(
      'Douze croquis roses de la mascotte, qui testent la forme du livre et la longueur des bras et des jambes',
      'Twelve pink sketches of the mascot, trying out book shapes and arm and leg lengths'
    ),
    tr(
      'Croquis roses de la mascotte et de ses expressions : yeux en cœur, colère, larmes, vertige',
      'Pink sketches of the mascot and its expressions: heart eyes, anger, tears, dizziness'
    ),
    tr(
      'Cinq essais de couleurs de la mascotte version sport : livre vert, bleu foncé, violet, blanc ou bleu clair',
      'Five colour tests of the sports mascot: green, dark blue, purple, white or light blue book'
    ),
    tr(
      'Croquis roses des neuf thèmes de la mascotte, légendés à la main : histoire, géo, sport, jeux vidéo, classique…',
      "Pink sketches of the mascot's nine themes with handwritten French labels: history, geography, sport, video games..."
    ),
    tr(
      'Croquis roses de la mascotte déguisée en peintre, en roi à perruque et en monstre de Frankenstein',
      "Pink sketches of the mascot dressed as a painter, a king in a wig and Frankenstein's monster"
    ),
    tr(
      "Treize croquis roses de la mascotte, carrée ou trapézoïdale, la plupart les poings levés, l'une en larmes, une autre en colère",
      'Thirteen pink sketches of the mascot, square or tapered, most with raised fists, one crying and one angry'
    ),
  ].map((description, i) => ({
    fileName: `recherche-0${i + 1}`,
    title: tr(
      `Mascotte La Table des Savoirs - recherches ${i + 1}`,
      `La Table des Savoirs mascot - sketches ${i + 1}`
    ),
    description,
    ratio: 'landscape' as const,
  })),
}

// Carnets de croquis : la couverture de la grille en /sketchbooks/<id>.webp (cadre commun, carnets fins
// à 3/5 de la hauteur des larges), le livre dans /sketchbooks/<id>/ (0.webp = couverture).
// Sans titre, le carnet s'appelle « n°<id> ». `pages: 0` : couverture seule, pas de page détail
export const SKETCHBOOKS: ArtworkCollection = {
  folderName: 'sketchbooks',
  detail: { basePath: '/art/sketchbooks', routeName: 'sketchbook' },
  artworks: [
    { fileName: '1', title: 'Patchole', ratio: 'portrait', pages: 91 },
    { fileName: '2', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '3', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '4', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '5', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '6', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '7', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '8', title: 'Kawaii', ratio: 'portrait', pages: 119 },
    { fileName: '9', title: 'Burger', ratio: 'portrait', pages: 117 },
    { fileName: '10', title: tr('Monstres', 'Monsters'), ratio: 'portrait', pages: 123 },
    { fileName: '11', title: '', ratio: 'portrait', pages: 0 },
    { fileName: '12', title: "King's row", ratio: 'portrait', pages: 121 },
    { fileName: '13', title: 'Sh*t show', ratio: 'portrait', pages: 119 },
    { fileName: '14', title: 'Ariane', ratio: 'portrait', pages: 101 },
    { fileName: '15', title: 'Lucmau', ratio: 'portrait', pages: 123 },
  ],
}

export const EMILIEN: ArtworkCollection = {
  folderName: 'emilien',
  artworks: [
    {
      fileName: 'vignette-site-de-quiz',
      title: tr(
        "Vignette YouTube d'Emilien - Je sors un site de quiz",
        'YouTube thumbnail for Emilien - Je sors un site de quiz'
      ),
      description: tr(
        'Vignette YouTube « Je sors un site de quiz » : Emilien touche ses lunettes, à côté du logo de La Table des Savoirs',
        'YouTube thumbnail "Je sors un site de quiz": Emilien touches his glasses next to the La Table des Savoirs logo'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'vignette-k-culture',
      title: tr(
        "Vignette YouTube d'Emilien - K Culture, Emilien VS Etoiles",
        'YouTube thumbnail for Emilien - K Culture, Emilien VS Etoiles'
      ),
      description: tr(
        'Vignette YouTube « K Culture » : Émilien contre Étoiles, face à face, la mascotte entre les deux',
        'YouTube thumbnail "K Culture": Émilien versus Étoiles, face to face with the mascot between them'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'vignette-squiz',
      title: tr(
        "Vignette YouTube d'Emilien - On joue à Squiz",
        'YouTube thumbnail for Emilien - On joue à Squiz'
      ),
      description: tr(
        'Vignette YouTube « On joue à Squiz ! » : Emilien et la mascotte devant des hiboux bleus',
        'YouTube thumbnail "On joue à Squiz !": Emilien and the mascot in front of blue owls'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'vignette-futur-goat',
      title: tr(
        "Vignette YouTube d'Emilien - Futur GOAT, Valorant",
        'YouTube thumbnail for Emilien - Futur GOAT, Valorant'
      ),
      description: tr(
        'Vignette YouTube « Futur GOAT ? » : Emilien, la mascotte et un homme aux cheveux gris devant une partie de Valorant',
        'YouTube thumbnail "Futur GOAT ?": Emilien, the mascot and a grey-haired man in front of a Valorant game'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ecran-attente-jour',
      title: tr(
        "Écran d'attente Twitch d'Emilien - Le live commence bientôt, jour",
        '"Starting soon" Twitch screen for Emilien, day'
      ),
      description: tr(
        "« Le live commence bientôt » : de jour, la mascotte admire un point d'interrogation géant au sommet d'une montagne",
        '"Le live commence bientôt": in daylight, the mascot marvels at a giant question mark on a mountain top'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'ecran-attente-nuit',
      title: tr(
        "Écran d'attente Twitch d'Emilien - Le live commence bientôt, nuit",
        '"Starting soon" Twitch screen for Emilien, night'
      ),
      description: tr(
        "« Le live commence bientôt » : la même montagne la nuit, le point d'interrogation éclaire la mascotte",
        '"Le live commence bientôt": the same mountain at night, with the question mark lighting up the mascot'
      ),
      ratio: 'landscape',
    },
    {
      fileName: 'zevent-donation-goals',
      title: tr(
        "Donation goals d'Emilien pour le ZEvent",
        "Emilien's donation goals for the ZEvent"
      ),
      description: tr(
        '« ZEvent, donation goals » : Emilien, la mascotte et la liste de ses défis, de 1 € à 100 000 €',
        '"ZEvent, donation goals": Emilien, the mascot and his list of challenges, from €1 to €100,000'
      ),
      ratio: 'landscape',
    },
  ],
}
