# Portfolio

Portfolio for a Product Designer working across mobile apps and web. Static HTML/CSS/JS: no build step, ready for GitHub Pages.

**Live (after enabling Pages):** https://habibabalti.github.io/Portfolio/

## What's inside

| Page | File |
| --- | --- |
| Home: hero, intro, Mobile apps, Brand websites, approach, about, contact | `index.html` |
| Projects list with Apps / Web filters | `projects.html` |
| Wardrobe App in Liquid Glass: iOS 27 + iPhone Duo | `work/liquid-glass.html` |
| Complaint App: AI-assisted iOS app, 0→1 | `work/complaint-app.html` |
| IKEA Repair Assistant: iPhone, iPad, desktop | `work/ikea.html` |
| H&M, Kiabi, Mondial Tissus, Furlan Marri, MOEA, Garanty: brand websites | `work/hm.html`, `work/kiabi.html`, `work/mondial-tissus.html`, `work/furlan-marri.html`, `work/moea.html`, `work/garanty.html` |
| Not found page | `404.html` |

All screens are real exports from the Figma files, stored as WebP in `assets/work/<project>/`.

Design and interaction details:

- **Liquid-glass lens** in the hero that bends the headline behind it (real refraction in Chrome and Edge, frosted glass elsewhere).
- Preloader, page-curtain transitions, inertial smooth scroll (Lenis), split-text reveals, film grain.
- Stacking app cards, a horizontally scrollable brand websites row (swipe, shift-scroll, drag or arrows), and a filterable projects list with hover previews.
- Browser frames that **scroll through the full page on hover**; click any web screenshot to open it full size.
- A **before/after slider** comparing the original app with the Liquid Glass redesign.
- Responsive layouts. With *Reduce motion* turned on, or JavaScript off, the site is static and everything stays readable.

## 1. Publish on GitHub Pages

1. Merge this branch into `main` (when merging a pull request, *Squash and merge* lets you write one clean commit message).
2. On GitHub, open **Settings → Pages**.
3. Set **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then **Save**.
4. After a minute the site is live at `https://habibabalti.github.io/Portfolio/`.

## 2. Add your details: `assets/js/config.js`

```js
window.SITE = {
  status: 'Open to new opportunities',           // green dot in the hero; '' hides it
  cv: 'assets/Habiba-Balti-CV.pdf',              // add your PDF to assets/: '' hides the CV buttons
  email: 'baltihabiba123@gmail.com',             // Let's talk and the contact link open this
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/…' },
    { label: 'Behance',  url: '' },              // empty = hidden
    { label: 'Dribbble', url: '' },
  ],
};
```

Your photo lives in `assets/me/portrait.webp` (4:5). Replace that file to change it.

The iPhone mockup comes from your Figma file and lives in `assets/mockup/iphone.webp`. Every phone on the site uses it: the screen image sits underneath the frame.

## 3. Edit text or swap screens

- All copy is plain HTML. Open the page, search for the sentence, edit it.
- To replace a screen, export the frame from Figma and save it over the matching file in `assets/work/<project>/` (same name, `.webp`), or point the `src` in the HTML to your new file.
- Phone screens look best at 2x (about 780 px wide). Desktop pages at 1440 px wide, any height.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Credits

- Animation: [GSAP](https://gsap.com) + ScrollTrigger (standard no-charge license), smooth scroll: [Lenis](https://lenis.darkroom.engineering) (MIT). Both vendored in `assets/vendor/`.
- Fonts (self-hosted, SIL Open Font License): Inter Tight, Instrument Serif, Geist Mono.
- Brand names and screens belong to their owners and are shown as client work.
