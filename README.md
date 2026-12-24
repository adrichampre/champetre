# Champ'hêtre en Aubrac

Site des deux locations de Nasbinals, en français (`site/`) et en anglais (`site/en/`).

## Modifier le site

1. Changer les textes ou les coordonnées (`CONTACT_EMAIL`, `CONTACT_PHONE`) dans `build.py`.
2. Lancer `python3 build.py`.
3. Aperçu : `python3 -m http.server 8000 -d site`, puis ouvrir <http://localhost:8000>.

Ne pas modifier les fichiers `.html` à la main : ils sont régénérés.

## Publier (GitHub Pages)

```sh
git add -A && git commit -m "Mise à jour du site"
git push origin main
git subtree push --prefix site origin gh-pages
```

## Formulaire de réservation

Il utilise [FormSubmit](https://formsubmit.co). Au tout premier envoi, un e-mail d'activation arrive
à `CONTACT_EMAIL` : cliquer sur le lien, puis refaire un essai.

## Avant de faire connaître le site

- Compléter les mentions légales (nom, adresse, SIRET le cas échéant) et les conditions de location.
- Ajouter le numéro d'enregistrement des meublés de tourisme.
- Passer `INDEXABLE = True` dans `build.py` pour apparaître dans les moteurs de recherche.
- Nom de domaine : le déclarer dans *Settings > Pages* du dépôt et ajouter le fichier `site/CNAME`.
