# Nabatea Journeys: website

A fast, static website for a Jordan tours company, built with Astro + Tailwind CSS and hosted on Cloudflare Pages.

## Everyday edits (no coding needed)

| What you want to change | File to edit |
|---|---|
| Tour prices, durations, descriptions, stops, add/remove a tour | `src/data/tours.json` |
| Business email, WhatsApp number, live website URL, form key | `src/data/site.json` |
| Menu links | `src/data/navigation.json` |
| Brand colors and fonts | `src/styles/global.css` (the `@theme` block at the top) |
| Page text | `src/pages/index.astro`, `about.astro`, `tours.astro`, `contact.astro` |

### Adding a tour
Copy one `{ ... }` block in `src/data/tours.json`, paste it after a comma, and change the values:
- `id`: short, lowercase, hyphens only (used in links), e.g. `"aqaba-snorkel"`
- `category`: one of `"day-trip"`, `"multi-day"`, `"desert"` (controls the filter buttons)
- `featured`: `true` to show on the home page (the first 4 featured tours appear)
- `priceFrom`: a number, no currency symbol

### WhatsApp number
In `site.json`, `whatsapp` is digits only, with the country code and no `+` or spaces (Jordan: `9627XXXXXXXX`).
`whatsappDisplay` is how it looks on screen.

### Contact form (Web3Forms, free)
1. Go to https://web3forms.com, enter the email address where inquiries should arrive, and click **Create Access Key**.
2. Copy the key from the email they send you.
3. Paste it into `site.json` as the value of `formAccessKey`.
Until then, the form falls back to opening the visitor's email app.

## Replacing photos
All placeholders are in `public/images/`. Each placeholder shows its recommended size.

| Placeholder | Ratio | Minimum size |
|---|---|---|
| `hero-petra.svg` (home hero) | 16:9 | 2400 x 1350 |
| `tours/*.svg` (tour cards) | 4:3 | 1200 x 900 |
| `local-expertise.svg` (home) | 4:5 portrait | 1000 x 1250 |
| `about-story.svg` (about) | 3:2 | 1500 x 1000 |
| `team/guide-*.svg` (about) | 1:1 square | 800 x 800 |
| `og-default.png` (social share preview) | 1.91:1 | 1200 x 630, must be JPG/PNG |

To swap one: save your photo as a `.jpg` (ideally under 300 KB; https://squoosh.app makes this easy), put it in the same folder, then update the path:
- tour photos: the `image` field in `tours.json` (e.g. `/images/tours/petra-day-trip.jpg`)
- other photos: search the page file for the `.svg` name and change it to your `.jpg`

**Before launch:** replace the placeholder stats on the home page ("12+ years", "4.9/5" and so on) and the team names on the About page with real details.

## Running it on your computer
```
npm install      # first time only
npm run dev      # preview at http://localhost:4321
npm run build    # production build into dist/
```

## Deploying
The site is connected to Cloudflare Pages through GitHub. Every time changes are pushed to the `main` branch, Cloudflare rebuilds and publishes the site in about a minute.
Build settings: framework preset **Astro**, build command `npm run build`, output folder `dist`.
