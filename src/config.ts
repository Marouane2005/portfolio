/**
 * Single source of truth for prices, offers, deal flags and contact details.
 * Edit values here; every language and every section reads from this file.
 * Translated labels live in src/i18n/*.ts, numbers and flags live here.
 */

// ---------------------------------------------------------------------------
// Site
// ---------------------------------------------------------------------------
/** Public origin, used for canonical URLs, hreflang and the sitemap. */
export const SITE_URL = "https://marouane-elaasri.vercel.app";

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------
/** WhatsApp number, international format. The wa.me link uses digits only. */
export const WHATSAPP_NUMBER = "+212605375600";
/** Number for normal phone calls (tel: link). */
export const CALL_NUMBER = "+212715048124";
export const CONTACT_EMAIL = "maroozi2018@gmail.com";

// ---------------------------------------------------------------------------
// First-client deal
// ---------------------------------------------------------------------------
/**
 * Set to false once the slots are gone. The deal band, the deal line in the
 * hero and the deal mention in the contact section disappear; the rest of the
 * page stays complete.
 */
export const FIRST_CLIENT_DEAL_ENABLED = true;
/** Price in DH of a business site under the deal. */
export const FIRST_CLIENT_DEAL_PRICE = 2000;
/** Number of clients the deal is open to. */
export const FIRST_CLIENT_DEAL_SLOTS = 3;

// ---------------------------------------------------------------------------
// Plans (prices in DH)
// ---------------------------------------------------------------------------
export const CURRENCY_LABEL = "DH";

export type FeatureValue = boolean | number | "weeks" | null;

export const PLANS = {
  starter: {
    price: 3000,
    /** Typical delivery time in weeks, null = depends on the project. */
    deliveryWeeks: 1,
  },
  pro: {
    price: 5000,
    deliveryWeeks: null as number | null,
  },
} as const;

/**
 * Feature matrix. One row per feature; the label for each id is translated in
 * src/i18n/*.ts (offers.features). A number is shown as "up to N", true shows
 * a tick, false shows a dash.
 */
export const FEATURES: ReadonlyArray<{
  id: string;
  starter: boolean | number;
  pro: boolean | number;
}> = [
  { id: "pages", starter: 5, pro: 10 },
  { id: "static", starter: true, pro: true },
  { id: "animations", starter: false, pro: true },
  { id: "dashboard", starter: false, pro: true },
  { id: "multilingual", starter: false, pro: true },
  { id: "blog", starter: false, pro: true },
  { id: "booking", starter: false, pro: true },
  { id: "analytics", starter: false, pro: true },
];

// ---------------------------------------------------------------------------
// Prices outside Morocco (same amount in EUR, GBP or USD)
// ---------------------------------------------------------------------------
export const ABROAD_PRICES = {
  enabled: true,
  starter: 300,
  pro: 500,
  currencies: ["EUR", "GBP", "USD"],
} as const;

// ---------------------------------------------------------------------------
// Work shown on the page (website demos only)
// ---------------------------------------------------------------------------
export const WORK = [
  { id: "template", url: "https://site-briefs-template.vercel.app", demoLang: "FR" },
  { id: "salon", url: "https://site-briefs-salon.vercel.app", demoLang: "FR" },
  { id: "dentist", url: "https://site-briefs-dentist.vercel.app", demoLang: "DE" },
  { id: "gym", url: "https://site-briefs-gym.vercel.app", demoLang: "EN" },
] as const;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
export const whatsappDigits = WHATSAPP_NUMBER.replace(/\D/g, "");
export const waLink = (message: string) =>
  `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
export const telLink = `tel:${CALL_NUMBER}`;
export const mailLink = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

/**
 * Latin digits in every language. French and Arabic group thousands with a
 * no-break space ("3 000"), English with a comma ("3,000").
 */
export const formatAmount = (n: number, lang: "fr" | "ar" | "en" = "fr") => {
  const s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : "\u00A0");
  // Isolate the number so it keeps its order inside right-to-left sentences.
  return lang === "ar" ? `\u2066${s}\u2069` : s;
};

/** "+212605375600" -> "+212 6 05 37 56 00" (Moroccan mobile grouping). */
export const displayPhone = (n: string) =>
  n.replace(/^(\+212)(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, "$1 $2 $3 $4 $5 $6");
