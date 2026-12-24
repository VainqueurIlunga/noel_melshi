# 🎄 Un cadeau de Noël ❤️

Site statique : écran « cadeau » avec chant de Noël et neige, notre histoire, photos, vidéos,
lettre, souhait de Noël, compte à rebours et la grande demande.

## Personnaliser

Tout se règle dans **`code/config.js`** (prénoms, photos, vidéos, musique, WhatsApp).

| Quoi | Où déposer le fichier | Puis dans `config.js` |
|---|---|---|
| Photos | `code/photos/` | ajouter `{ src: "photos/nom.jpg", caption: "..." }` dans `photos` |
| Vidéos | `code/videos/` (.mp4, < 50 Mo) | ajouter `{ src: "videos/nom.mp4", caption: "..." }` dans `videos` |
| Chant de Noël | `code/music/noel.mp3` | rien à faire (sinon un « Jingle Bells » de secours joue) |
| Musique du « Oui » | `code/music/amoureux.mp3` | déjà en place |

Les sections Photos et Vidéos se masquent toutes seules si leur liste est vide.
Les textes (histoire, lettre, souhait, question) se modifient directement dans `code/index.html`.

## Tester en local

```bash
cd code && python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mettre en ligne sur GitHub Pages

1. Crée un dépôt sur GitHub et pousse ce dossier (branche `main`).
2. Sur GitHub : **Settings → Pages → Source : GitHub Actions**.
3. Le workflow `.github/workflows/pages.yml` publie le dossier `code/` à chaque push.
   L'adresse s'affiche dans l'onglet **Actions** (du type `https://<pseudo>.github.io/<depot>/`).

⚠️ Le site est public : ne mets aucun mot de passe dans `config.js`.
GitHub refuse les fichiers de plus de 100 Mo : compresse les vidéos si besoin.
