# Survey Campaign Builder

A simplified frontend application for creating survey campaigns with a live mobile preview. Built for the AppVersal frontend intern assignment.

## Tech stack
- React.js — functional components and hooks
- JavaScript (ES modules)
- CSS — custom styling, responsive layout
- Vite — development server and production build
- Lottie Web (light player) — renders uploaded Lottie JSON animations only; no UI component library

## Requirements

Node.js 20 or newer and npm.

## Setup

1. Extract this ZIP file and open the survey-campaign-builder folder in VS Code.
2. Open the integrated terminal in that folder.
3. Run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (normally http://localhost:5173).

To build and preview the production version:

```bash
npm run build
npm run preview
```

## Features

- **Content:** change the number of survey questions, edit titles and subtitles, add and delete options (minimum two), toggle additional comments, configure question CTA text, and add conditional rules.
- **Thank you page:** toggle the final screen, edit text, upload PNG/JPG/JPEG/GIF or Lottie JSON media, edit the CTA, and optionally enter an HTTP(S) redirect URL.
- **Styling:** edit background, all four corner radii, backdrop color/opacity, display delay, question and subtitle typography, option layout (radio, checkbox, filled, two-column), option dimensions, spacing, selected and unselected colors and borders, comments, CTA, cross button, and thank you page styles.
- **Mobile preview:** select a question, choose answers, write comments, follow conditional rules, close the survey, and replay to test a configured display delay. Editing updates the preview in real time.
- Responsive layout for desktop and smaller screens.

## Folder structure

```text
survey-campaign-builder/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── defaults.js
    ├── styles.css
    └── components/
        ├── Fields.jsx
        ├── ContentEditor.jsx
        ├── StylingEditor.jsx
        └── Preview.jsx
```

## How the code works

- `App.jsx` holds survey questions, thank you content, styles, and the selected preview page using React's `useState`.
- The editors receive those values as props and call update functions when the user changes a field.
- React re-renders `Preview.jsx` with the updated state immediately. No save button, external state manager, or backend is needed.
- `Fields.jsx` contains reusable inputs, toggles, collapsible panels, and file uploads.
- `defaults.js` contains initial data and a function to create new questions.
- Media files are read locally with FileReader. Lottie JSON files use the light SVG renderer (animations requiring expressions are not supported).
- Survey choices and comments are maintained only for the live preview. The builder is a frontend-only demo; refreshing resets state. The simplified logic supports jumping forward or finishing early, not arbitrary repeated/backward branching.

## Deployment

**Live demo URL:** Pending deployment — replace this line with the actual URL after deployment.

**GitHub repository:** Pending upload — replace this line with the actual repository URL.

### Push to GitHub

Create an empty repository in your GitHub account, then run the commands below from the project folder, replacing the example URL.

```bash
git init
git add .
git commit -m "Build survey campaign builder"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/survey-campaign-builder.git
git push -u origin main
```

### Deploy with Vercel

1. Log in to Vercel and select Add New → Project.
2. Import the GitHub repository.
3. Choose Vite as the framework preset.
4. Build command: `npm run build`. Output directory: `dist`.
5. Click Deploy and copy the generated deployment URL into this README.

Alternatively, deploy the repository with Netlify using the same build command and publish directory (`dist`).

## Submission checklist

- [ ] GitHub repository URL
- [ ] Public Vercel or Netlify live demo URL
- [ ] README updated with both actual links
- [ ] Verify the live deployment in a browser before submitting

## Verification

The production build was successful. Browser smoke tests passed for dynamic question count, title updates, adding/deleting options, comments, conditional routing, live background changes, multiple checkbox selections, replay delay, thank you text, GIF upload, Lottie JSON rendering, and mobile horizontal overflow. No runtime errors were observed in those tests.
