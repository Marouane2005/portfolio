# Marouane El Aasri, portfolio

One-page site selling website builds to businesses in Morocco and abroad. Astro (static output) and Tailwind CSS 4, no client-side framework, self-hosted fonts. Three languages on separate static routes: French `/` (default), Arabic `/ar/` (RTL), English `/en/`.

## Run

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

## Edit prices, deal and contacts

Everything numeric lives in `src/config.ts`:

| Key | What it does |
| --- | --- |
| `FIRST_CLIENT_DEAL_ENABLED` | `true` shows the deal band, the hero line and the contact note. `false` removes all three; the page stays complete. |
| `FIRST_CLIENT_DEAL_PRICE` / `FIRST_CLIENT_DEAL_SLOTS` | Deal price in DH and number of slots. |
| `PLANS`, `FEATURES` | Starter and Pro prices, delivery time, and the feature matrix rows. |
| `ABROAD_PRICES` | Prices outside Morocco (EUR / GBP / USD). `enabled: false` hides the line. |
| `WHATSAPP_NUMBER` | Builds the `wa.me` link (digits only) with a greeting in the active language. |
| `CALL_NUMBER`, `CONTACT_EMAIL` | `tel:` and `mailto:` links. |
| `WORK` | The demo sites shown in the Work section. |
| `SITE_URL` | Public origin for canonical URLs, hreflang, sitemap and robots.txt. Set it to the final domain. |

Text lives in `src/i18n/fr.ts`, `ar.ts` and `en.ts`. `fr.ts` defines the shape; the other two are typed against it, so a missing key fails the build.

## Work screenshots

Stored as webp in `src/assets/work/` (1440px-wide desktop captures of the four demo sites, resized at build time). To refresh one, replace the file with the same name.

## Deploy

Static output, no server runtime. On Vercel, import the repository: the Astro preset is detected, build command `npm run build`, output directory `dist`. `vercel.json` only adds long cache headers for hashed assets.
