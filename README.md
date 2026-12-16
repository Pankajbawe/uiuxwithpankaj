# Pankaj Meena — UI/UX & Graphic Designer Portfolio

Personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, Lucide Icons, and React Bits.

## Quick Customization

Edit `PORTFOLIO_CONFIG` at the top of `src/App.tsx`:
- `profilePhoto` -> `/public/images/...`
- `project1Image`, `project2Image` -> `/public/images/...`
- `cvPdfUrl` -> `/public/files/...`
- Social URLs, email, and WhatsApp number

## Local Development

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `portfolio` or `<username>.github.io`).
2. Connect and push `main`:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repo, open **Settings -> Pages**, set **Source** to **GitHub Actions**, and wait ~1 minute for the **Deploy Portfolio to GitHub Pages** workflow to publish your live URL.
