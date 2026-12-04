<div align="center"><img src="./docs/youcode.png" align="center"/></div>

# FloraDesk

**Gestion de pépinière & météo agricole**

Application web responsive pour gérer l'inventaire d'une pépinière, suivre les stocks et consulter la météo locale grâce à l'API [Open-Meteo](https://open-meteo.com/).

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-20232A?logo=javascript&logoColor=F7DF1E)
![Vite](https://img.shields.io/badge/Vite-20232A?logo=vite&logoColor=646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-20232A?logo=tailwindcss&logoColor=06B6D4)
![Open-Meteo](https://img.shields.io/badge/Weather-Open--Meteo-20232A?logo=cloudflare&logoColor=white)

**Projet :** Soutenance croisée N°1 — A1 — YouCode 2026–2027  
**Période :** 30 novembre – 4 décembre 2026  
**Démo :** [`Live Preview`](http://www.floradesk.ma.s3-website.eu-north-1.amazonaws.com/) .
**Suivi du projet :** [`Tableau Jira`](https://elmoutaouakkilabdelmoughit.atlassian.net/?continue=https%3A%2F%2Felmoutaouakkilabdelmoughit.atlassian.net%2Fwelcome%2Fsoftware%3FprojectId%3D10072&atlOrigin=eyJpIjoiM2NmMDc1MTQyZDBlNDkyNDllY2Y3MDY4NzUzYWVlMzMiLCJwIjoiamlyYS1zb2Z0d2FyZSJ9)

---

## Aperçu

<table>
  <tr>
    <th align="center">Desktop</th>
    <th align="center">Tablette</th>
    <th align="center">Mobile</th>
  </tr>
  <tr>
    <td align="center" valign="top">
      <img src="docs/screenshots/desktop.png" alt="Desktop" />
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/tablet.png" alt="Tablette" />
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/mobile.png" alt="Mobile" />
    </td>
  </tr>
</table>

## Fonctionnalités

- **Tableau de bord :** nombre de références, quantité totale et valeur du stock.
- **Inventaire :** ajout, modification et suppression de plantes, avec confirmation avant suppression.
- **Recherche et filtres :** recherche par nom, filtre par catégorie, tri par nom/prix/stock et pagination.
- **Stocks critiques :** alerte lorsque la quantité est inférieure ou égale à 5.
- **Météo locale :** recherche parmi plus de 390 villes marocaines, température actuelle et conseils d'entretien.
- **Persistance :** inventaire conservé dans `indexDB`et dernière ville dans `localStorage`, .
- **Export :** téléchargement de l'inventaire au format `CSV`.

## Technologies

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB" alt="React 19" /></a>
  <a href="https://developer.mozilla.org/fr/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-ES6%2B-20232A?logo=javascript&logoColor=F7DF1E" alt="JavaScript" /></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-20232A?logo=vite&logoColor=646CFF" alt="Vite" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4-20232A?logo=tailwindcss&logoColor=06B6D4" alt="Tailwind CSS 4" /></a>
  <a href="https://axios-http.com/"><img src="https://img.shields.io/badge/Axios-20232A?logo=axios&logoColor=671DDF" alt="Axios" /></a>
</p>
<p align="center">
  <a href="https://open-meteo.com/"><img src="https://img.shields.io/badge/Open--Meteo-API-20232A?logo=cloudflare&logoColor=white" alt="Open-Meteo" /></a>
  <a href="https://github.com/jakearchibald/idb"><img src="https://img.shields.io/badge/IndexedDB-idb-20232A?logo=googlechrome&logoColor=white" alt="IndexedDB" /></a>
  <a href="https://sweetalert2.github.io/"><img src="https://img.shields.io/badge/SweetAlert2-20232A?logo=javascript&logoColor=F7DF1E" alt="SweetAlert2" /></a>
  <a href="https://lucide.dev/"><img src="https://img.shields.io/badge/Lucide-Icons-20232A?logo=lucide&logoColor=white" alt="Lucide" /></a>
  <a href="https://eslint.org/"><img src="https://img.shields.io/badge/ESLint-20232A?logo=eslint&logoColor=4B32C3" alt="ESLint" /></a>
</p>

<div align="center">
  <table>
    <thead>
      <tr>
        <th align="center">Usage</th>
        <th align="center">Outils</th>
      </tr>
    </thead>
    <tbody>
      <tr><td align="center">Interface</td><td align="center">React 19, composants fonctionnels et Hooks</td></tr>
      <tr><td align="center">Développement</td><td align="center">Vite, JavaScript ES6+</td></tr>
      <tr><td align="center">Styles</td><td align="center">Tailwind CSS 4, Flexbox et CSS Grid</td></tr>
      <tr><td align="center">Données locales</td><td align="center">IndexedDB avec <code>idb</code>, <code>localStorage</code></td></tr>
      <tr><td align="center">API météo</td><td align="center">Open-Meteo Geocoding et Forecast, Axios, <code>openmeteo</code></td></tr>
      <tr><td align="center">Interface utilisateur</td><td align="center">SweetAlert2, Lucide, Meteocons</td></tr>
      <tr><td align="center">Qualité et versioning</td><td align="center">ESLint, Git, GitHub</td></tr>
    </tbody>
  </table>
</div>

## Structure du projet

```text
FloraDesk/
├── public/
│   └── data/                 # Inventaire initial et villes marocaines
├── src/
│   ├── assets/               # Images et ressources
│   ├── components/           # Composants React et interface
│   ├── services/             # CRUD, filtres, validation, météo, export
│   ├── helpers/              # IndexedDB, pagination, icônes météo
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

Le projet sépare les composants d'interface, les services métier et les utilitaires de gestion des données.

## Données et météo

Les 120 plantes initiales sont chargées depuis `public/data/data.json`. Au premier lancement, elles sont enregistrées dans IndexedDB. Les ajouts, modifications et suppressions sont ensuite conservés après rechargement.

Exemple d'une plante :

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://…"
}
```

Le module météo utilise deux étapes :

1. **Géocodage :** convertit le nom d'une ville marocaine en coordonnées.
2. **Prévisions :** récupère la température et le code météo actuel pour afficher les conditions et un conseil d'entretien.

## Qualité

- Formulaires validés en temps réel et à la soumission.
- Interface responsive adaptée aux écrans mobile, tablette et desktop.
- HTML sémantique, labels associés aux champs et attributs ARIA pour les éléments interactifs.
- Gestion des états de chargement, des erreurs et des résultats vides.

## Améliorations envisagées

- Ajouter le vent et les précipitations au widget météo.
- Étendre la recherche au nom scientifique.
- Améliorer l'accessibilité des messages de validation.
- Ajouter des tests automatisés avec Vitest et Testing Library.

## Auteur

**Abdelmoughit Elmoutaouakkil** — Apprenant YouCode

[<img src="https://skillicons.dev/icons?i=github" height="30" />](https://github.com/AR1ANDLE) [<img src="https://skillicons.dev/icons?i=linkedin" height="30" />](https://www.linkedin.com/in/ariandle) [<img src="./docs/youcode.png" height="30"/>](https://intranet.youcode.ma/profile)

---

_Projet pédagogique — YouCode 2026–2027._
