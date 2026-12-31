# Bharti Ji — Birthday Surprise

A responsive, three-scene birthday website built with React and Vite. No backend or database is required.

## Features

- Smooth, draping silk-curtain reveal for the hand-drawn portrait.
- Warm forest-green, pearl, sage and lavender visual theme.
- Three-tier CSS 3D birthday cake with candles and a moving knife slice.
- A small card topper on the top tier. Tap it to expand the birthday greeting.
- Flip the card to see four personal photos. Tap any photo to open it in a full-size lightbox.
- Paper-burn transition into the cake scene.
- Flashlight interaction over the friendship scrapbook in the final scene.
- Responsive desktop and mobile layouts.

## Run locally

Requirements: Node.js 20.19 or newer (Node 22 is recommended).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

Vite outputs the production files to `dist/`.

## Deploy to Vercel

Import this folder as a Vite project in Vercel and use:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

No environment variables are needed.

## Personal photos

All supplied and cropped photos are stored in `public/images/`. Replace an image with the same filename to update it without changing the React code.

### Interaction fixes
- The close (×) control is now rendered on both sides of the flipping birthday card, so it remains visible and clickable whether the card is showing the greeting or the photo album.
- All four gallery photos use one delegated click handler on the photo grid. Clicking any part of a photo tile opens that exact image in the full-size lightbox; inner image decorations no longer intercept pointer input.
- Pressing Escape closes the card when the lightbox is not open. The lightbox retains its own Escape-to-close behavior.
