# Kasida AT — Website

A concept marketing site for the Instagram boutique [@kasida.at](https://www.instagram.com/kasida.at) — an atelier for hand-embroidered Kashmiri couture (Tilla, Aari & Sozni work) by Ansuya Thakur.

Built with:
- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** for styling, with a custom heritage palette (oxblood, saffron, pine, walnut, ivory)
- **Framer Motion** for scroll reveals, parallax, and the signature "running stitch" divider animation
- Photography from **Unsplash** (free license), credited in `lib/data.ts`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `app/page.tsx` — assembles the page from section components
- `components/` — Navbar, Hero, StatsMarquee, Craft, Collections, InstagramFeed, Contact, Footer, StitchDivider
- `lib/data.ts` — brand copy, stats, and Unsplash image URLs

## Notes

- This is a fan/concept site inspired by the public Instagram profile and is not affiliated with Instagram or Meta.
- All ethnic-wear photography is illustrative stock from Unsplash, not actual Kasida AT product photography — swap in real photos before using this commercially.
- WhatsApp/contact number shown is the one listed in the Instagram bio.
