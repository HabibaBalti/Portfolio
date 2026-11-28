# Habiba Balti — Portfolio

Creative portfolio for a UI/UX & Product Designer. Static HTML/CSS/JS — no build step, ready for GitHub Pages.

**Live (after enabling Pages):** https://habibabalti.github.io/Portfolio/

## What's inside

| Page | File |
| --- | --- |
| Home — hero, statement, selected work, delivery index, approach, about, contact | `index.html` |
| Case study 01 — SYW App in Liquid Glass + iPhone Duo | `work/syw-liquid-glass.html` |
| Case study 02 — SYW Complaint App (0→1) | `work/syw-complaint.html` |
| Case study 03 — IKEA App | `work/ikea.html` |
| Not found page | `404.html` |

Design and interaction details, inspired by Awwwards Sites of the Year:

- **Liquid-glass lens** in the hero that bends the name behind it (real refraction in Chrome/Edge, frosted glass elsewhere). It's a nod to the Liquid Glass project.
- Preloader with counter, page-curtain transitions between pages, inertial smooth scroll (Lenis).
- Oversized kinetic type, split-text reveals, scroll-scrubbed statement, film grain.
- Sticky stacking case-study cards, pinned horizontal "Approach" track, hover-preview delivery index.
- Page colour morphs between light / dark / accent as you scroll; custom cursor with labels; magnetic CTA.
- Fully responsive. With *Reduce motion* turned on, or JavaScript off, the site is static and everything stays readable.

## 1. Publish on GitHub Pages

1. Merge this branch into `main` (or pick this branch in step 3).
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then **Save**.
4. After a minute the site is live at `https://habibabalti.github.io/Portfolio/`.

## 2. Add your details

Edit **`assets/js/config.js`**. Every page reads it:

```js
window.SITE = {
  email: 'hello@yourdomain.com',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/…' },
    { label: 'Behance',  url: '' },   // empty = hidden
    { label: 'Dribbble', url: '' },
    { label: 'GitHub',   url: 'https://github.com/HabibaBalti' },
  ],
};
```

## 3. Add your real screens from Figma

Every visual on the site starts as a CSS-drawn device mockup. To replace one, export a frame from Figma and drop it into the matching path. The site detects the file and swaps the image in automatically. You don't need to edit any code. The table shows `.jpg`, but `.webp` and `.png` work too.

| Where it appears | Save as | Suggested size |
| --- | --- | --- |
| Home card — SYW Liquid Glass | `assets/work/syw-liquid-glass/card.jpg` | 1600 × 1500 |
| Home card — SYW Complaint | `assets/work/syw-complaint/card.jpg` | 1600 × 1500 |
| Home card — IKEA | `assets/work/ikea/card.jpg` | 1600 × 1500 |
| Case study cover (each project) | `assets/work/<project>/cover.jpg` | 2400 × 1350 (16:9) |
| Case study wide image | `assets/work/<project>/01.jpg` | 2400 × 1350 (16:9) |
| Case study tall images | `assets/work/<project>/02.jpg`, `03.jpg` | 1600 × 2000 (4:5) |
| Delivery hover previews | `assets/work/delivery/hm.jpg`, `kiabi.jpg`, `mondial-tissus.jpg`, `furlan-marri.jpg`, `moea.jpg`, `garanty.jpg`, `more.jpg` | 1600 × 1100 |
| Your portrait (About) | `assets/me/portrait.jpg` | 1200 × 1500 (4:5) |

`<project>` is `syw-liquid-glass`, `syw-complaint` or `ikea`.

Tips: in Figma, put your screens on a coloured background frame at the sizes above and export at 1x or 2x as JPG/WebP (keep each under ~500 KB). Before publishing client work, check that you're allowed to show it.

## 4. Edit the words

All copy is plain HTML. Search for the sentence you want to change and edit it. The case-study text describes what you shared about each project (the Liquid Glass adaptation, the iPhone Duo version, the Apple validation, the 0→1 complaint app). Add specifics like research methods, metrics or quotes wherever you have them. Real numbers make a case study much stronger.

- To **add a delivery brand**, copy an `<li class="index__row">` in `index.html` and a matching `<div class="preview__item">` (keep the order the same and bump `--i`).
- To **add a case study**, duplicate a file in `work/`, change its text, and add a card in the *Selected work* section of `index.html`.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Credits

- Animation: [GSAP](https://gsap.com) + ScrollTrigger (standard no-charge license), smooth scroll: [Lenis](https://lenis.darkroom.engineering) (MIT). Both vendored in `assets/vendor/`.
- Fonts (self-hosted, SIL Open Font License): Inter Tight, Instrument Serif, Geist Mono.
- Brand names in the delivery list refer to client projects. No brand logos are used.
