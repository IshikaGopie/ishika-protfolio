# Ishika Portfolio

Personal portfolio website built with React.

## Getting started (local)

### Prerequisites

- Node.js **18+** recommended
- npm (comes with Node)

### Install & run

```bash
npm install
npm start
```

The app will start on `http://localhost:3000`.

## Environment variables (EmailJS)

The Contact page uses EmailJS and expects these variables at build/runtime.

Create a `.env` file in the project root:

```bash
REACT_APP_PUBLIC_KEY=your_emailjs_public_key
REACT_APP_SERVICE_ID=your_emailjs_service_id
REACT_APP_TEMPLATE_ID=your_emailjs_template_id
```

Notes:
- The `REACT_APP_` prefix is required for Create React App to expose variables to the browser.
- Don’t commit `.env` (it should stay local / be set in your hosting provider).

## Available scripts

- `npm start`: start the dev server
- `npm test`: run tests (watch mode)
- `npm run build`: create a production build in `build/`
- `npm run deploy`: deploy `build/` to GitHub Pages via `gh-pages`

## Deployment

### Netlify (recommended)

This repo includes `netlify.toml` with a SPA redirect (`/* -> /`) for React Router.

In Netlify:
- **Build command**: `npm run build`
- **Publish directory**: `build`

Set the EmailJS variables in Netlify:
- Site settings → Build & deploy → Environment → add:
  - `REACT_APP_PUBLIC_KEY`
  - `REACT_APP_SERVICE_ID`
  - `REACT_APP_TEMPLATE_ID`

### GitHub Pages

This project includes `gh-pages`.

```bash
npm run deploy
```

If you deploy to a subpath (typical for GitHub Pages), you may want to change `homepage` in `package.json` to your Pages URL, e.g.:
`https://<username>.github.io/<repo-name>/`.

## Project structure

```text
src/
  components/
    atoms/
    molecules/
    assets/
  pages/
public/
```

