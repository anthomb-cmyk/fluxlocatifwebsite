# Portail client — composants de design

Fichiers HTML autonomes exportés depuis l'outil de design. **Ouvrir n'importe
quel `.dc.html` directement dans un navigateur, il n'y a pas d'étape de
compilation.**

| Fichier | Contenu |
| --- | --- |
| `Portail client.dc.html` | Portail propriétaire, version ordinateur (refonte) |
| `Portail client mobile.dc.html` | Version téléphone, 390 × 844, nouvelle |
| `Portail client (v1).dc.html` | Version ordinateur précédente, conservée comme historique |
| `support.js` | Runtime dont les trois `.dc.html` ont besoin |
| `_ds/` | Bundle du design system FluxLocatif rattaché à l'export |
| `github.md` | Reçu de synchronisation de l'outil de design |

Chaque `.dc.html` charge `./support.js` par chemin relatif, et le fichier mobile
charge en plus `_ds/…/colors_and_type.css`. Garder les fichiers ensemble dans ce
dossier, et garder les noms tels quels, espaces compris.

Les polices viennent de Google Fonts, donc l'aperçu demande une connexion.

## Ce que ce dossier n'est pas

Ce sont des **références de design** pour l'interface du portail propriétaire.
Ce n'est pas du code applicatif. Rien ici n'est importé, compilé ou servi par
l'application Next.js, et rien ici ne doit l'être. Le dossier est en dehors de
`src/`, il n'apparaît dans aucune configuration de build.

Pour porter un changement dans le produit, le réimplémenter dans le code de
l'application. Ne pas copier ces fichiers dans `src/`.
