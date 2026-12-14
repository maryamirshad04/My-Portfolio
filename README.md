# A Day in My World — Maryam Irshad's portfolio

A portfolio you walk into. It opens on a pixel start screen. Then you push a cart down a late-night grocery aisle to a back wall full of things to click:

- **Convex mirror:** the intro. It shows a stylized avatar that dissolves into a photo.
- **Cork board polaroids:** illustrations.
- **Posters:** projects.
- **Shelf objects:** a mug for About, a laptop for software, a sketchbook for design, a controller for games, a kitten for GitHub, a plant for interests.
- **CCTV:** animations.
- **Staff door:** leads to the classic scrolling portfolio.

The classic site has these sections: About, Design (brand system, social posts, blog headers, icon set, pitch deck), Web & UI (live, scrollable project frames), Illustration, Motion, Stack and Contact.

## Stack

Next.js 16 (app router) · React 19 · React Three Fiber + drei · Tailwind CSS v4 · Framer Motion · MongoDB (blog + guestbook)

## Performance notes

- The 3D chunk is code-split and downloads while the boot screen plays.
- Models are meshopt-compressed with WebP textures (~1.6 MB total), and Lambert materials replace PBR.
- The canvas renders at about 0.6× DPR and is upscaled pixelated, which gives the PSX look cheaply.
- Rendering is on demand and pauses when the canvas is off-screen.
- Sound is synthesized with WebAudio, so the site ships no audio files.
- `?skip` jumps straight to the portfolio, and `?explore` jumps to the wall.

## Easter eggs

- Press `L` to flicker the lights.
- Enter the Konami code to summon ghosts.
- Open the console.
- Hover the shelf products during the walk.
- Your basket fills as you inspect the wall.

## Env

```
MONGODB_URI=...   # required by the blog routes at build time; the guestbook falls back to localStorage without it
```

## Credits

The 3D models are CC-BY 4.0 (modified). The authors are listed in the site footer and in `src/lib/content.js`.
