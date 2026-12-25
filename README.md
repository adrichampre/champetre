# Champ'hêtre en Aubrac

Site des deux locations de Nasbinals, en français et en anglais (`/en/`).
Astro + React, Tailwind CSS, [shadcn/ui](https://ui.shadcn.com) et `BlurFade` de [Magic UI](https://magicui.design).

## Deux versions à comparer

- **A** (`/champetre/`) : sobre, style magazine. Fichiers dans `src/views/`, `src/layouts/`, `src/components/`.
- **B** (`/champetre/v2/`) : « La ligne d'horizon », animée. Fichiers dans `src/v2/`.

Le bouton « Version A / B » en bas de page passe de l'une à l'autre. Les textes, prix et photos sont
communs (`src/content.ts`, `src/assets/`) : une modification vaut pour les deux, et `npm run deploy`
les publie ensemble.

Une fois le choix fait, supprimer la version écartée et `src/components/VersionSwitch.astro`.

## Modifier le site

Il faut Node 22 (`nvm use`), puis `npm install` la première fois.

- Textes, coordonnées, photos de chaque logement : `src/content.ts`
- Mise en page : `src/views/` ; couleurs et polices : `src/styles/theme.css`
- Photos : `src/assets/` (retirer les métadonnées GPS avant d'en ajouter)

Aperçu : `npm run dev`, puis ouvrir <http://localhost:4321/champetre/index.html>.
Vérification : `npm run check`.

## Publier (GitHub Pages)

```sh
git add -A && git commit -m "Mise à jour du site"
git push origin main
npm run deploy
```

## Formulaire de réservation

Il utilise [Web3Forms](https://web3forms.com), avec la clé `WEB3FORMS_KEY` de `src/content.ts`.
Les demandes arrivent à l'adresse qui a servi à créer la clé : pour changer de destinataire, créer une
nouvelle clé avec la nouvelle adresse, et mettre aussi à jour `CONTACT_EMAIL`.

## Skills de design (Copilot)

Ils sont installés dans `.github/skills/`, hors du dépôt. Pour les réinstaller :

- [Impeccable](https://impeccable.style) : `npx impeccable install --providers=github --scope=project --no-hooks`
- [UI Skills](https://www.ui-skills.com) (`baseline-ui`, `fixing-accessibility`, `fixing-metadata`) et
  `taste-copywriting` : `copilot skill add --project <chemin ou URL du SKILL.md>`
- Vérifier : `copilot skill list`

Ne pas installer `design-taste-frontend` (Taste Skill) : l'audit Gen Agent Trust Hub le classe
« critique » (décembre 2026).

## Avant de faire connaître le site

- Compléter les mentions légales (nom, adresse, SIRET le cas échéant) et les conditions de location.
- Ajouter le numéro d'enregistrement des meublés de tourisme.
- Passer `INDEXABLE = true` dans `src/content.ts` pour apparaître dans les moteurs de recherche.
- Nom de domaine : le déclarer dans *Settings > Pages* du dépôt, ajouter le fichier `public/CNAME`,
  puis mettre à jour `site` et `base` dans `astro.config.mjs`.
