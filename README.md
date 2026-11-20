# Elza Coffee — React + SCSS

Home page of the "Coffee Shop Web Design" Figma file, built with React (Vite) and SCSS.

```bash
npm install
npm run assets   # downloads the images into public/img (see below)
npm run dev
```

## Structure

- `src/assets.js` — **all** the text and image paths (edit content here).
- `public/img/` — all images, referenced as `/img/<name>`.
- `src/components/<Section>/` — one folder per section (`.jsx` + `.scss`).
- `src/styles/` — variables (colors/fonts/breakpoints), mixins, global styles.

## Images

`npm run assets` tries to download every image the design uses into `public/img`
(the Figma links are temporary; if one fails the script prints its file name so you can export that layer by hand).

Export these two by hand from Figma (they come as a single flattened artwork):

| File | Figma node |
| --- | --- |
| `public/img/hero-art.png` | Hero Img — node `12:42` |
| `public/img/footer-bg.png` | Bg footer — node `12:3581` |

## Things to double check against Figma

- **Hero**: the label of the second button (`Button 2`, node `12:393`) and the content of the `card` (node `12:395`) could not be read — they are placeholders in `assets.js` / `Hero.jsx`.
- **Font**: "Leiko" is not a free font. Add it with `@font-face` if you own it, otherwise Lora is used as the fallback.
- **Decorations**: the coffee-bean decorations (frame `Coffee beans`, and the beans around the Our Story image) are not included.
- **Reviews**: only Tyler's review has text in the design, the other four cards only have avatars.
