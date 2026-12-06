// Centralized public site configuration with the same fallbacks used across the app.
export const siteName = import.meta.env.VITE_SITE_NAME ?? "DEVIGN";
export const siteTitle = import.meta.env.VITE_SITE_TITLE ?? "DEVIGN Portfolio";
export const contactEmail =
  import.meta.env.VITE_CONTACT_EMAIL ?? "hello@devign.io";
