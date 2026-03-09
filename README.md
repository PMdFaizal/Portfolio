# Faizal Portfolio

Personal portfolio built with **Next.js 14**, **React**, and **Tailwind CSS** using static export (`out/`).

## Repository

GitHub: [https://github.com/PMdFaizal/Portfolio](https://github.com/PMdFaizal/Portfolio)

## Local setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run locally:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

Generated static files are written to `out/`.

## GitHub Pages deployment

This repo includes a workflow at `.github/workflows/deploy.yml` that deploys on every push to `main`.

1. Push this repository to GitHub.
2. In GitHub: `Settings` -> `Pages`.
3. Under `Build and deployment`, set `Source` to **GitHub Actions**.
4. Push to `main` (or run the workflow manually from the Actions tab).

The site will be published at:
`https://<your-github-username>.github.io/<repo-name>/`

## Tech stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
