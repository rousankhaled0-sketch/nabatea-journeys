# Nabatea Journeys: website

A fast, static website for a Jordan tours company, built with Astro + Tailwind CSS and hosted on Cloudflare Pages.

## Everyday edits (no coding needed)

| What you want to change | File to edit |
|---|---|
| Tour prices, durations, descriptions, stops, add/remove a tour | `src/data/tours.json` |
| Business email, WhatsApp number, live website URL, form key | `src/data/site.json` |
| All page text, menu names and Google titles, in Portuguese | `src/data/text.pt.json` |
| The same text in English | `src/data/text.en.json` |
| Photo credits | `src/data/credits.json` |
| Brand colors and fonts | `src/styles/global.css` (the `@theme` block at the top) |
| Page layout (not text) | `src/views/` |

### Adding a tour
Copy one `{ ... }` block in `src/data/tours.json`, paste it after a comma, and change the values:
- `id`: short, lowercase, hyphens only (used in links), e.g. `"aqaba-snorkel"`
- `category`: one of `"day-trip"`, `"multi-day"`, `"desert"` (controls the filter buttons)
- `featured`: `true` to show on the home page (the first 4 featured tours appear)
- `priceFrom`: a number in euros, no currency symbol
- every text (`title`, `summary` and so on) has a `pt` and an `en` version

### WhatsApp number
In `site.json`, `whatsapp` is digits only, with the country code and no `+` or spaces (Jordan: `9627XXXXXXXX`).
`whatsappDisplay` is how it looks on screen.

### Contact form (Web3Forms, free)
1. Go to https://web3forms.com, enter the email address where inquiries should arrive, and click **Create Access Key**.
2. Copy the key from the email they send you.
3. Paste it into `site.json` as the value of `formAccessKey`.
Until then, the form falls back to opening the visitor's email app.

## Languages
Portuguese is at `/`, English under `/en`. Change a text in both `text.pt.json` and `text.en.json`.

## Replacing photos
Photos are in `public/images/`. Save your own JPG with the same file name and shape to replace one, then remove its entry from `src/data/credits.json`. The current photos are from Unsplash (Unsplash License); the credits page names their photographers.

| Photo | Ratio | Size |
|---|---|---|
| `hero-petra.jpg` (home) | 16:9 | 2000 x 1125 |
| `tours/*.jpg` (tour cards) | 4:3 | 1200 x 900 |
| `local-expertise.jpg` (home) | 4:5 portrait | 1000 x 1250 |
| `about-story.jpg` (about) | 3:2 | 1500 x 1000 |
| `og-pt.png`, `og-default.png` (social share, PT and EN) | 1.91:1 | 1200 x 630 |

## Running it on your computer
```
npm install      # first time only
npm run dev      # preview at http://localhost:4321
npm run build    # production build into dist/
```

## Deploying
The site is connected to Cloudflare Pages through GitHub. Every time changes are pushed to the `main` branch, Cloudflare rebuilds and publishes the site in about a minute.
Build settings: framework preset **Astro**, build command `npm run build`, output folder `dist`.
