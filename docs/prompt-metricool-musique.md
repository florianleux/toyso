# Prompt : musique et planification dans Metricool

À coller dans une nouvelle session, après avoir rempli la première ligne. Écrit en décembre 2026, après les carrousels des carnets
et l'ajout de musique sur 25 reels déjà programmés.

---

Programme un post Instagram dans Metricool. Fichiers : <DOSSIER>. Type : <carrousel ou reel>. Date : <DATE>. Pour remplacer un post existant : <DATE DU POST>.

## Départ

- Il faut les connecteurs Metricool et Google Drive. Marque Metricool : `toysoooo`, identifiant 9130249, fuseau Europe/Paris.
- Mes posts partent à 10 h. Lis le calendrier (`getScheduledPosts`) avant de proposer une date. Une longue période est refusée : demande deux mois à la fois.
- Les posts en brouillon (`draft: true`) ne sont pas publiés. Ne les compte pas comme programmés.
- Aucun script n'est nécessaire, sauf `ffmpeg` pour le son. Les vidéos et leurs copies sont dans des dossiers `*.local`, ignorés par git.

## Musique d'un reel

Les carrousels des carnets n'ont pas de musique. Pour un reel :

1. **Vérifie le son actuel.** `ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 <video>` n'affiche rien si la vidéo est muette.
2. **Choisis un morceau libre de droits** et vérifie sa licence sur sa page. Déjà utilisés : [Mixkit](https://mixkit.co/license/), et [OpenGameArt](https://opengameart.org) pour les morceaux CC0. Une partie du catalogue Mixkit est en « Restricted License » : écarte-la. N'utilise pas de chanson connue, Instagram peut couper le son.
3. **Demande mon accord avant de télécharger** : nom du fichier, site, taille.
4. **Ajoute le son sans toucher à l'image** (`-c:v copy`). `<D>` est la durée de la vidéo en secondes, `<F>` vaut `<D>` moins 2 :

   ```bash
   ffmpeg -i video.mp4 -stream_loop -1 -i musique.mp3 -map 0:v -map 1:a -c:v copy \
     -af "loudnorm=I=-14:TP=-1.5,afade=t=out:st=<F>:d=2" -ar 48000 -c:a aac -b:a 128k \
     -t <D> -movflags +faststart sortie.mp4
   ```

5. **Fais-moi écouter la vidéo** avant de programmer. Tu ne peux pas entendre le morceau : dis-moi que tu l'as choisi sur sa description.

Le catalogue de musiques de Metricool est fermé pour ce compte (erreur 403). [Son aide](https://help.metricool.com/fr/comment-ajouter-de-laudio-a-vos-instagram-reels-depuis-metricool-2o2ks) demande un compte Instagram connecté via Facebook. Dans ce catalogue, la musique commence toujours à la seconde 0 et ne marche que sur les reels.

## Dépôt des fichiers par Google Drive

Metricool prend ses médias à une adresse en ligne. Le passage par Drive évite de publier les fichiers ailleurs.

1. Cherche le dossier Drive `Instagram TOYSO`. Les fichiers y sont lisibles par toute personne qui a le lien : n'y mets que ce qui va être publié.
2. Envoie chaque fichier avec `create_file`, avec `disableConversionToGoogleType: true`. Sans cette option, une image JPEG devient un document Google.
3. Sur le Mac, `base64Content` accepte `sha256:<empreinte>:<chemin absolu>`, ce qui évite de recopier le fichier. L'empreinte vient de `shasum -a 256 <fichier>`.
4. Nomme les fichiers avec la date et le rang : `2027-01-08 carnet burger 01.jpg`.
5. Reste sous 7 Mo. Au-delà d'environ 7,5 Mo, l'envoi échoue. Pour un reel un peu trop lourd, baisse le son à 80 kbit/s (`-b:a 80k`) et garde l'image intacte. Pour un fichier bien plus lourd, demande-moi de le glisser moi-même dans Drive.

## Programmer ou remplacer

- Nouveau post : `createScheduledPost`. Post existant : `updateScheduledPost`.
- `media` : les liens `viewUrl` renvoyés par Drive, dans l'ordre d'affichage. 10 médias au maximum pour un carrousel.
- `instagramData.type` : `POST` pour un carrousel, `REEL` pour un reel.
- Légende d'un carnet : `Le carnet « Burger », daté de 2016 ! 🍔`, avec une majuscule au nom, puis à la ligne `#sketchbook #carnetdecroquis #inking #illustrateurfrancais`.

`updateScheduledPost` écrase le post tout de suite et ne permet pas de revenir en arrière. Avant de l'appeler :

1. Relis le post et garde dans un fichier son `uuid`, sa date, sa légende et les adresses de ses médias. Télécharge aussi les médias. Exemple : `carrousels.local/anciens-posts-metricool/`.
2. Montre-moi ce qui change (date, légende, images retirées) et attends mon accord.
3. Renvoie le contenu complet du post, même ce qui ne change pas : un champ oublié est perdu.
4. Commence par un seul post, contrôle-le, puis fais les autres.

L'`id` change à chaque mise à jour, l'`uuid` reste le même.

## Contrôle

- Relis chaque post : date, 10 h, légende, nombre et ordre des médias, `autoPublish: true`, `draft: false`.
- Metricool copie les fichiers sur `static.metricool.com`. Télécharge ces copies et compare-les aux originaux avec `cmp` : elles doivent être identiques.
- Une musique ajoutée ne doit changer ni la date, ni la légende, ni l'image du reel.

## Pas encore vérifié

- La publication d'un carrousel qui mélange images et vidéo : premier cas le 8 janvier 2027.
- La publication d'un reel avec la musique dans le fichier : premier cas le 28 décembre 2026.

Après la première publication, corrige cette section.

## Fin

- Donne-moi le lien de chaque post : `https://app.metricool.com/planner/calendar?blogId=9130249&openWithPostUuid=<uuid>`.
- Ne supprime aucun post et ne touche pas aux autres sans mon accord.
