# BKH Jerky: homepage concepts

Two static homepage mockups for the BKH Jerky redesign.

| Page | What it is |
| --- | --- |
| `index.html` | Landing page that links to both concepts |
| `v1-bright/` | Concept A: Bold & Bright (vibrant colour, big product sections) |
| `v2-premium/` | Concept B: Golden Premium (dark, gold, refined serif) |

Plain HTML, CSS and JavaScript, with no build step. The libraries and fonts are in `assets/`, so nothing loads from outside sites:

- [GSAP](https://gsap.com/) + ScrollTrigger for scroll animation
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- [Swiper](https://swiperjs.com/) for the product carousel (concept B)
- Fonts from Fontsource: Anton, Archivo, Cormorant Garamond, Manrope, and a 3-character subset of Noto Serif SC for 美金香

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `bkh-homepage-concepts`).
2. Upload everything in this folder to the repository root, keeping the folder structure.
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`. Share that link with the client.

The pages carry `noindex`, so search engines won't list them.

## Preview locally

Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Notes

- Product images, prices and copy come from the current BKH site and Instagram bio.
- Buttons, cart, filters and the newsletter form are interactive but send nothing.
- Placeholder photography: the grill close-ups are reused in several spots. Swap in shop, storefront and lifestyle photos when they're available (`assets/img/`).
