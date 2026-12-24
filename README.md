# 🎄 Un cadeau de Noël pour Melshi ❤️

Site statique : écran « cadeau » avec chant de Noël et neige, notre histoire, photos, vidéo,
lettre, souhait de Noël, vœux pour l'an prochain, compte à rebours et la grande demande.

En ligne : https://vainqueurilunga.github.io/noel_melshi/

## Personnaliser

Tout se règle dans **`config.js`** (prénoms, photos, vidéos, musique, WhatsApp).

| Quoi | Où déposer le fichier | Puis dans `config.js` |
|---|---|---|
| Photos | `photos/` | ajouter `{ src: "photos/nom.jpg", caption: "..." }` dans `photos` |
| Vidéos | `videos/` (.mp4, < 50 Mo) | ajouter `{ src: "videos/nom.mp4", caption: "..." }` dans `videos` |
| Chant de Noël | `music/noel.mp3` | rien à faire (sinon un « Jingle Bells » de secours joue) |
| Musique du « Oui » | `music/amoureux.mp3` | déjà en place |

Les textes (histoire, lettre, souhait, vœux, question) se modifient directement dans `index.html`.

## Tester en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000 dans Chrome ou Firefox
```

## Mettre en ligne (GitHub Pages)

1. Pousser sur la branche `main`.
2. Sur GitHub : **Settings → Pages → Source : Deploy from a branch → `main` / `(root)`**.
3. Le site se met à jour 1 à 2 minutes après chaque push.

⚠️ Le site est public : ne mets aucun mot de passe dans `config.js`.
GitHub refuse les fichiers de plus de 100 Mo : compresse les vidéos si besoin.
