# DEVIGN Portfolio

Personal portfolio for Kenn Balaga, a multidisciplinary designer and developer. Built with React and Vite, styled with Tailwind CSS v4, and animated with Lenis smooth scrolling and scroll-triggered reveals. The interface uses a Figma-inspired visual language: selection bounding boxes and artboard labels.

Project artboards are labeled concept previews until real screenshots are available. The portfolio does not display client testimonials or outcome metrics without verified source material.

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

`VITE_SITE_NAME` should be the brand only (`DEVIGN`), because the header uses it as the wordmark.

## Pages and navigation

The menu opens separate Home, Projects, Services, About me, and Contact views. Inner pages use shareable query URLs such as `/Devign-Portfolio/?page=services`; browser Back/Forward and refresh restore the selected page. The menu closes before navigating, and page changes use a short crossfade when View Transitions are available.

## Project structure

```
src/
  App.jsx                 Page navigation and home layout
  main.jsx                React entry point
  config.js               Site name, title, and contact email from env
  index.css               Tailwind import, theme tokens, keyframes
  data/
    projects.js           Shared project data
  hooks/
    useLenis.js           Smooth-scroll setup and cleanup
    useTheme.js           Class-based dark mode + localStorage persistence
    useMenuFocus.js       Drawer focus and scroll management
  components/
    LoadingScreen.jsx     Animated preloader
    FigmaBoundingBox.jsx  Hover selection frame with measured dimensions
    ScrollReveal.jsx      Scroll-triggered fade/slide reveal
    ProjectShowcase.jsx   Featured project grid (home)
    ProjectsPage.jsx      Full projects view
    ServicesPage.jsx      Services view
    AboutPage.jsx         About view
    ContactPage.jsx       Contact view
    PageLayout.jsx        Shared inner-page layout
    ProjectDialog.jsx     Accessible project overview dialog
    ProjectVisual.jsx     Labeled concept previews for projects
    SiteNavigation.jsx    Shared header and themed navigation drawer
    SiteNavigation.css    Navigation styles and menu transition
    ServicesSection.jsx   Service cards
    AboutSection.jsx      Bio and contact details
    ApproachSection.jsx   Design and development process
    Footer.jsx
    ThemeToggle.jsx
```

## Theming

Light mode is the default, including the hero and loading screen. `useTheme` toggles `.dark` on `<html>` and saves the choice in `localStorage` under `devign-theme-v2`. An inline script in `index.html` applies the saved theme before first paint.

Theme switching uses a short page crossfade where View Transitions are supported, with CSS color transitions as a fallback. Reduced-motion preferences disable the animation.

Tailwind v4 does not auto-load `tailwind.config.js`, so the `dark` variant is declared explicitly in `src/index.css`:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Keep this in place; without it, `dark:*` utilities compile to a `prefers-color-scheme` media query and the toggle stops controlling them.

## Deployment

The site deploys to GitHub Pages through `.github/workflows/ci.yml`, which lints, builds, and publishes `dist` on pushes to `main` or `master`.

Because `.env` is gitignored, the workflow defines the production `VITE_*` values in its `lint-and-build` job. Update those values there when the site configuration changes, or move them to repository-level variables/secrets if you prefer.

`vite.config.js` uses `/Devign-Portfolio/` for GitHub Pages and `/` when Vercel's `VERCEL=1` build variable is present. This keeps asset URLs correct on both hosts. If the GitHub Pages repository is renamed or uses a custom domain, update the Pages path in that file.

Vercel detects Vite and publishes `dist` automatically. The checked-in `.env.production` sets `VITE_SHOW_PRELOADER=false` so the HTML preloader flag has a value even when no project-level environment variable is configured. A Vercel environment variable with the same name can override it. When checking a deployment, make sure Vercel built the latest commit from `main`.
