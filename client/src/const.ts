export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "Queen Ventures";
export const APP_LOGO = "/images/logo.png";
export function getLoginUrl() { return "/login"; }

/** Organization details — single source of truth for trust signals. */
export const ORG = {
  name: "Queen Ventures",
  tagline: "A 501(c)(3) Nonprofit Organization",
  ein: "33-2444800",
  email: "info@queenventures.org",
  addressLines: ["8 The Green", "Dover, DE 19901"],
  foundedYear: 2023,
} as const;

/** Primary site navigation shown in the header. */
export const NAV_ITEMS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Impact", href: "/impact" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Contact", href: "/contact" },
];

/** Standard program-benefits disclaimer text (reused by ProgramDisclaimer). */
export const PROGRAM_DISCLAIMER =
  "Program benefits may vary based on eligibility, funding availability, and partner placement. Queen Ventures does not guarantee employment, income, housing placement, or business funding.";
