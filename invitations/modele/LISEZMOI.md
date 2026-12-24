# Modèle d'invitation de mariage

Toute l'invitation se règle dans **`config.js`**. Les autres fichiers ne changent pas d'une invitation à l'autre.

| Fichier | Rôle | À modifier ? |
|---|---|---|
| `config.js` | Noms, date, lieu, textes, photos, couleurs, musique | **Oui, à chaque fois** |
| `index.html` | 4 lignes « PARTAGE » en haut (aperçu WhatsApp) | **Oui, ces 4 lignes** |
| `photos/` | Vos photos | **Oui** |
| `invitation.js` | Construit la page à partir de `config.js` | Non |
| `invitation.css` | Le style | Seulement pour changer le design |

## Créer une nouvelle invitation

1. Copiez le dossier `modele` sous un nouveau nom, en minuscules et sans espace :

   ```powershell
   Copy-Item -Recurse invitations\modele invitations\moussa-awa
   ```

2. Mettez les photos dans `invitations/moussa-awa/photos/`, puis supprimez les `exemple-*.svg`.
3. Remplissez `config.js` : chaque rubrique est commentée.
4. Dans `index.html`, modifiez les 4 lignes entre les repères « PARTAGE » : titre, description, et adresse de l'image de partage avec le nom du nouveau dossier.
5. Testez en local, puis commitez et poussez. L'invitation sera en ligne sur `https://shamstudio.site/invitations/moussa-awa/`.

## Les photos

- **Grande photo** (`heros.photo`) : en portrait, 1200 px de large suffit. Réglez le cadrage avec `heros.position`, par exemple `'center 20%'` pour remonter le cadre sur les visages.
- **Galerie** : autant de photos que vous voulez, en format 3:4 de préférence.
- **Image de partage** (`photos/partage.jpg`) : carrée, 640 × 640 px, moins de 300 Ko. C'est elle qui s'affiche dans WhatsApp.
- Pensez à alléger les photos : 200 à 400 Ko chacune.

## Masquer une section

Mettez la rubrique à `null` dans `config.js`, par exemple `galerie: null`. Le menu du bas s'adapte tout seul.

## Couleurs

Changez les 4 couleurs de la rubrique `couleurs`. Par exemple, pour l'émeraude de l'invitation El Fallou & Amy :

```js
couleurs: { fond: '#FAF6EE', sable: '#F1E8D8', accent: '#C9A86A', fonce: '#0E3B2E' }
```

## Musique

Déposez un fichier MP3 dans le dossier de l'invitation et indiquez son nom : `musique: 'musique.mp3'`. Elle démarre à l'ouverture de l'enveloppe, et un bouton en haut à droite permet de la couper. Utilisez une musique que vous avez le droit de diffuser.

## Réponses des invités

- **`mode: 'whatsapp'`** : l'invité remplit le formulaire et WhatsApp s'ouvre avec sa réponse déjà écrite, prête à envoyer au numéro indiqué. Rien à installer.
- **`mode: 'drive'`** : les réponses vont dans le fichier CSV de Drive et vous recevez un e-mail, comme pour El Fallou & Amy. Il faut d'abord créer l'album dans Drive, puis mettre son lien dans `presence.album`.

## Après le mariage

Pour transformer l'invitation en page de remerciement avec l'album :
`album: { lien: 'lien-de-l-album', texte: 'Retrouvez les photos du mariage.' }` et `presence: null`.
Le compte à rebours affiche tout seul le message `rebours.apres` une fois la date passée.
