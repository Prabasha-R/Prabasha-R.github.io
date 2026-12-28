# Prabasha Rathnayake — React Portfolio

Your supplied HTML/CSS/JavaScript portfolio has been converted into a React + Vite project. The existing dark interface, neon-lime accents, sections, terminal/code visuals, responsive navigation, hover effects, reveal animations, and typing intro are retained.

## Requirements
- Node.js 18 or newer
- npm
- Visual Studio Code (recommended)

## Run locally
1. Extract this ZIP file.
2. Open the `Prabasha-React-Portfolio` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Add your profile photo
Copy your photo into the `public` folder and name it exactly:

`profile-photo.jpg`

The navbar avatar and hero photo frame both use this image. If you do not add a photo, the design shows its built-in placeholder.

## Personalize before publishing
Search in `src/App.jsx` for:
- `your.email@example.com` — replace with your real email address.
- `your-linkedin-id` — replace with your LinkedIn profile URL.
- Project descriptions and GitHub URLs — check these match your real projects.

Your GitHub profile link is already set to `https://github.com/Prabasha-R`.

## Build for production

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository for this project and push the project files.
2. In the project terminal run:

```bash
npm install
npm run deploy
```

3. In GitHub, open **Settings → Pages** and select the `gh-pages` branch (root) as the deployment source if it is not selected automatically.
4. Wait for GitHub Pages to publish the site.

The Vite config uses relative asset paths (`base: './'`) so the build can be hosted from a GitHub Pages project repository.

## Project structure

```text
Prabasha-React-Portfolio/
├── public/
│   └── (add profile-photo.jpg here)
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```
