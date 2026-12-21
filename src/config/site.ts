// Site-wide settings for Newtree Transitions Resources.
// Page copy lives in src/content/ (pages, markets, shared sections).
// Markets are listed in src/config/markets.json; add one with
// `npm run new-market -- <slug> "<Market Name>"`.
// Anything written like a bracketed ALL-CAPS placeholder blocks `npm run build`
// until it is filled in, so placeholders can't go live by accident.

import marketList from './markets.json';

// PREVIEW MODE: while true, the site publishes even with placeholders, shows a
// "Preview" banner on every page, and asks search engines not to index it.
// Set to false to launch: the placeholder check then blocks publishing until
// every placeholder on a live page is filled in.
export const previewMode = false;

export const site = {
  // Public division name. The legal entity is Newtree Capital Resources LLC.
  name: 'Newtree Transitions Resources',
  shortName: 'Newtree Transitions Resources',
  tagline: '',
  legalName: 'Newtree Capital Resources LLC',
  // Production address. Keep in sync with `site` in astro.config.mjs.
  url: 'https://transitions.newtreecap.com',
  mainSite: { label: 'newtree-capital.net', href: 'https://www.newtree-capital.net' },
  // Contact details from the Luxury Seller Script v2.
  phone: { label: '707-502-2191', href: 'tel:+17075022191' },
  email: { label: 'harold@newtree-capital.net', href: 'mailto:harold@newtree-capital.net' },
  tollFree: { label: '(855) 496-1910', href: 'tel:+18554961910' },
  fax: '(707) 230-6437',
  booking: { href: 'https://www.newtree-capital.net/my-meeting-sheduler/' },
  contactPage: { href: 'https://www.newtree-capital.net/contact/' },
  homeBase: 'Eureka, California',
  mailingAddress: '3824 Jacobs Ave Spc 27, Eureka, CA 95501',
};

// Cloudflare Web Analytics (no cookies). Paste the token from the Cloudflare
// dashboard for this site. While empty, no analytics script is loaded.
export const analyticsToken = '';

export interface Market {
  slug: string;   // page address: /<slug>; content in src/content/markets/<slug>.md
  name: string;   // shown in the menu and on the home page, e.g. "Napa Valley"
  region: string; // short line under the name, e.g. "Northern California"
  live: boolean;  // false: not built, not listed, not checked for placeholders
}
export const markets: Market[] = marketList;
export const liveMarkets = markets.filter((m) => m.live);

// Menu: home, then each live market. The header button jumps to the page's
// request form.
export const nav = [
  { slug: 'index', href: '/', label: 'Home' },
  ...liveMarkets.map((m) => ({ slug: m.slug, href: `/${m.slug}`, label: m.name })),
];
export const cta = 'Explore private options';

// Footer "Important information", shown on every page.
export const disclosure =
  'Newtree Transitions Resources is a division of Newtree Capital Resources LLC. We may buy a property ourselves, or assign the purchase contract to another buyer and be paid for that; your price and terms stay the same. Every offer is in writing, and nothing is final until you sign a purchase agreement. We do not provide legal, tax, or financial advice; please consult your own advisers before you sign.';

// Form embeds (now a Brevo form; the key name is historical). In the markdown, `<!-- FORM: zoho-transitions-form -->`
// marks where a form goes. Paste the Zoho "iframe" embed URL (the src value)
// here to switch it on. While empty, the page shows the `fallback` text,
// followed by the contact email.
export const zohoForms: Record<string, { src: string; standalone?: string; height?: number; title: string; fallback: string }> = {
  'zoho-transitions-form': {
    standalone: 'https://aca1afe8.sibforms.com/serve/MUIFAIyh9s_XB0T3hPog1ULma9tLxpJrqfr3Z_ufUeo3Dnu2zGTc-_wBUdg_nSbysSFCw7te4n5JDuRTnsRfwKZI5-RbsVz2S3xnMsJtVYEq56CSKxRioiSwfFnHY2i9nAywucgDjVd21RYjDmT6zbTgY-GQ6Za15dhumdwiC4rgrhXsjsB89ojg0GdfL-VAfgUZg2TCvR7szG9J',
    src: 'https://aca1afe8.sibforms.com/v2/serve/MUIFAIyh9s_XB0T3hPog1ULma9tLxpJrqfr3Z_ufUeo3Dnu2zGTc-_wBUdg_nSbysSFCw7te4n5JDuRTnsRfwKZI5-RbsVz2S3xnMsJtVYEq56CSKxRioiSwfFnHY2i9nAywucgDjVd21RYjDmT6zbTgY-GQ6Za15dhumdwiC4rgrhXsjsB89ojg0GdfL-VAfgUZg2TCvR7szG9J', height: 1150, title: 'Private Options Request',
    fallback: 'Our online form is coming soon. In the meantime, call or text 707-502-2191, or email the property address and your ideal timing to',
  },
};
