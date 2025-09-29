**Ubuntu Kitchen — Site Restaurant (React + Vite)**

Application web d’un restaurant avec vitrine (landing page), page menu publique et un backoffice permettant d’ajouter des plats. Front-end en React (Vite) et API simulée avec JSON Server.

**Fonctionnalités**
- **Vitrine**: sections Hero, Features, About et Footer.
- **Menu public**: liste des plats depuis l’API (`/menus`).
- **Backoffice**: formulaire d’ajout de plat (titre, image, description, prix) avec prévisualisation.
- **Routing**: `react-router-dom` pour `/`, `/menu`, `/backoffice`.
- **UI**: Tailwind CSS v4 + DaisyUI, icônes Font Awesome.

**Stack Technique**
- **React**: 19 + Vite 7.
- **Styles**: Tailwind CSS 4 + DaisyUI via plugin Vite.
- **Routing**: `react-router-dom`.
- **HTTP**: `axios`.
- **Dev**: ESLint configuré, HMR Vite.

**Prérequis**
- Node.js 18+ (recommandé 20+)
- npm
- JSON Server (local) pour simuler l’API REST
  - Option 1: exécuter avec `npx json-server`
  - Option 2: installer globalement `npm i -g json-server`

**Installation**
- Cloner le dépôt
- Installer les dépendances: `npm install`

**Lancer en local**
- Démarrer l’API JSON Server:
  - `npx json-server -w DB/database.json -p 5000`
  - L’API sera disponible sur `http://localhost:5000/menus`
- Démarrer l’application:
  - `npm run dev`
  - Front-end sur `http://localhost:5173`

**Scripts Utiles**
- `npm run dev`: lance Vite en mode développement.
- `npm run build`: build de production.
- `npm run preview`: sert le build pour prévisualisation.
- `npm run lint`: exécute ESLint.

**Structure du Projet (résumé)**
- `src/`
  - `components/`: `Navbar.jsx`, `Footer.jsx`
  - `pages/`
    - `landing_page/`: `Hero.jsx`, `Features.jsx`, `About.jsx`, `LandingPage.jsx`
    - `menu/`: `MenuPage.jsx`, `components/MenuList.jsx`
    - `BackOffice/`: `Backoffice.jsx`, `components/Menuadd.jsx`, `components/MenuList.jsx`
  - `controllers/`: appels API (`GetMenuList.js`, `AddNewMenu.js`)
  - `css/`: `style.css` (Tailwind + DaisyUI)
- `DB/database.json`: base de données JSON pour JSON Server

**API (JSON Server)**
- Base: `http://localhost:5000`
- Ressource: `/menus`
  - `GET /menus`: liste des plats
  - `POST /menus`: ajoute un plat
- Exemple de schéma (dans `DB/database.json`):
  - `id` (string/auto), `title` (string), `link_img` (string URL), `description` (string), `price` (number/string)

Endpoints utilisés dans le code:
- Lecture: `src/controllers/GetMenuList.js`
- Création: `src/controllers/AddNewMenu.js`

**Backoffice — Utilisation**
- Accéder à `/backoffice` depuis la navbar.
- Remplir le formulaire (titre, image, description, prix) puis valider.
- La liste en dessous affiche les éléments présents en base.

**Navigation**
- `/` — Landing page
- `/menu` — Liste des plats (publique)
- `/backoffice` — Ajout et aperçu des plats

**Notes et Limitations**
- L’application dépend d’un JSON Server local sur le port `5000`. En production (ex: GitHub Pages), prévoir un vrai back-end ou un service d’API hébergé.
- Données non persistées côté front: la persistance dépend uniquement de `DB/database.json`.



**Captures d’écran**
- Déposez vos images PNG/JPG dans `public/screenshots/` avec ces noms:
  - `landing.png` — Page d’accueil
  - `menu.png` — Page Menu
  - `backoffice.png` — Backoffice (formulaire + liste)




<picture>
  <source srcset="public/screenshots/iPhone-13-PRO-landing.png" type="image/webp">
  <img src="public/screenshots/iPhone-13-PRO-landing.png" alt="Landing" />
  
</picture>

<picture>
  <source srcset="public/screenshots/iPhone-13-PRO-menu.png" type="image/webp">
  <img src="public/screenshots/iPhone-13-PRO-menu.png" alt="Menu" />
  
</picture>

<picture>
  <source srcset="public/screenshots/iPhone-13-PRO-backoffice.png" type="image/webp">
  <img src="public/screenshots/iPhone-13-PRO-backoffice.png" alt="Backoffice" />
  
</picture>
