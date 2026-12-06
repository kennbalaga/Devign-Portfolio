# DEVIGN Portfolio

Personal portfolio for Kenn Balaga, a multidisciplinary designer. Built with React and Vite, styled with Tailwind CSS v4, and animated with Lenis smooth scrolling and scroll-triggered reveals. The interface uses a Figma-inspired visual language: selection bounding boxes and artboard labels.

## Tech stack

- **React 19** with Vite 8
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **Lenis** (`@studio-freight/lenis`) for smooth scrolling
- **Lucide React** for icons
- **Oxlint** for linting

## Getting started

```bash
npm install
cp .env.example .env   # Windows: copy .env.example .env
npm run dev
```

The dev server prints the local URL (typically `http://localhost:5173/Devign-Portfolio/`, because the Vite `base` is set to `/Devign-Portfolio/`).

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server with HMR   |
| `npm run build`   | Build the production bundle to `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run Oxlint                           |

## Environment variables

Copy `.env.example` to `.env` and adjust the values. Only variables prefixed with `VITE_` are exposed to the client, and Vite bakes them in at build time — restart the dev server (and rebuild for production) after changing them.

| Variable                 | Purpose                                                       |
| ------------------------ | ------------------------------------------------------------- |
| `VITE_SITE_NAME`         | Brand wordmark shown in the header and footer (`DEVIGN`)      |
| `VITE_SITE_TITLE`        | Document title                                                |
| `VITE_SITE_DESCRIPTION`  | Site description (available for metadata use)                 |
| `VITE_SITE_URL`          | Public site URL (available for metadata use)                  |
| `VITE_CONTACT_EMAIL`     | Contact email used by `mailto:` links                         |
| `VITE_CONTACT_FORM_ENDPOINT` | Optional form endpoint (not currently wired up)           |
| `VITE_GA_MEASUREMENT_ID` | Optional analytics ID (not currently wired up)                |
| `VITE_ENABLE_ANALYTICS`  | Analytics feature flag (not currently wired up)               |
| `VITE_SHOW_PRELOADER`    | Set to `false` to skip the loading screen                     |

`VITE_SITE_NAME` should be the brand only (`DEVIGN`), because the header renders it as `DEVIGN / Portfolio`.

## Project structure

```
src/
  App.jsx                 Home view, navigation, and section layout
  main.jsx                React entry point
  config.js               Site name, title, and contact email from env
  index.css               Tailwind import, theme tokens, keyframes
  data/
    projects.js           Shared project data
  hooks/
    useLenis.js           Smooth-scroll setup and cleanup
    useTheme.js           Class-based dark mode + localStorage persistence
  components/
    LoadingScreen.jsx     Animated preloader
    FigmaBoundingBox.jsx  Hover selection frame with measured dimensions
    ScrollReveal.jsx      Scroll-triggered fade/slide reveal
    ProjectShowcase.jsx   Featured project grid (home)
    ProjectsPage.jsx      Full projects view
    ProjectDialog.jsx     Accessible project overview dialog
    ServicesSection.jsx   Service cards
    AboutSection.jsx      Bio, contact details, socials
    TestimonialsSection.jsx
    Footer.jsx
    ThemeToggle.jsx
```

## Theming

Dark mode is class-based: `useTheme` toggles `.dark` on `<html>` and persists the choice in `localStorage` under `devign-theme`. An inline script in `index.html` applies the saved (or system) theme before first paint to avoid a flash.

Tailwind v4 does not auto-load `tailwind.config.js`, so the `dark` variant is declared explicitly in `src/index.css`:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Keep this in place; without it, `dark:*` utilities compile to a `prefers-color-scheme` media query and the toggle stops controlling them.

## Deployment

The site deploys to GitHub Pages through `.github/workflows/ci.yml`, which lints, builds, and publishes `dist` on pushes to `main` or `master`.

Because `.env` is gitignored, the workflow defines the production `VITE_*` values in its `lint-and-build` job. Update those values there when the site configuration changes, or move them to repository-level variables/secrets if you prefer.

`vite.config.js` sets `base: '/Devign-Portfolio/'` to match the GitHub Pages repository path. If the repository is renamed or deployed to a custom domain, update `base` accordingly.
