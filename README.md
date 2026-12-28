# EnviroPac website

Next.js (App Router) and TypeScript, built from the EnviroPac Figma file. Styling is plain CSS Modules with design tokens in `src/app/globals.css`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Where things are

- `src/app`: one folder per page
- `src/components`: header, footer, buttons, leaf photos, form fields, motion
- `src/lib/products.ts`: product range content
- `src/lib/site.ts`: phone, email, address and hours (still placeholders)
- `src/lib/submit.ts`: where both forms hand over their data

## Motion

- `src/components/Motion.tsx` runs smooth scrolling (Lenis) and the scroll reveal.
- Add an entrance to any element with `{...reveal("up")}` from `src/lib/reveal.ts`. Variants: `up`, `left`, `right`, `scale`, `rush`. The second argument staggers siblings.
- Both switch off when the visitor asks for reduced motion.

## Before launch

- Connect `submitForm` in `src/lib/submit.ts`. Until then the forms validate and show success, but nothing is sent.
- Replace every `[bracketed]` placeholder: `grep -rn '"\[\|>\[' src`
- Add the certification logos, map, spec sheet PDF, privacy policy and accessibility pages.

## Photo sources

- `photo-compostable-bag.jpg`: John Cameron, [Unsplash](https://unsplash.com/photos/KENd4EBdqow) (no credit needed)
- `photo-converting.jpg`: Lucy Francesca Yanamango Veliz, [Unsplash](https://unsplash.com/photos/dLuEu0FLnN0) (no credit needed)
- `photo-extrusion.jpg`: Maarten Gielen, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Film_extrusion.jpg), CC BY-SA 4.0. Keep the credit under the photo on the capabilities page.
