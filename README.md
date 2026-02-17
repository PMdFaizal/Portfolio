# Faizal — Portfolio

Portfolio built with **Next.js 14**, **React**, and **Tailwind CSS**. Deploy-ready for Vercel, Netlify, or any static host.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Add your headshot**  
   Copy your profile image to:
   ```text
   public/assets/faizal-headshot.png
   ```
   (If you had one in the old `assets/` folder, copy it into `public/assets/`.)

3. **Run locally**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Build (static export)

```bash
npm run build
```

Output is in the `out/` folder. You can upload `out/` to any static host.

## Deploy

### Vercel (recommended)

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project** → import your repo.
3. Leave build settings as default (Next.js). Click **Deploy**.
4. Your site will be live at `https://your-project.vercel.app`.

### Netlify

1. Push to GitHub. In Netlify: **Add new site** → **Import from Git** → choose repo.
2. Build command: `npm run build`  
   Publish directory: `out`
3. Deploy.

### Other hosts

After `npm run build`, upload the contents of the `out/` directory to any static hosting (GitHub Pages, Cloudflare Pages, etc.).

## Tech stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- Static export for easy deployment
