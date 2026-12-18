# omar-portfolio

Personal site for Omar Thompson: React 19 + Vite + TypeScript, Geist type, no UI framework.

- **Edit copy:** everything lives in `src/data.ts`.
- **Run locally:** `npm install && npm run dev`
- **Build:** `npm run build` → `dist/`
- **Contact form:** set `VITE_WEB3FORMS_KEY` (see `.env.example`) in Vercel's environment variables. Without it, the form opens the visitor's email app instead.
- **Résumé:** `python3 scripts/resume.py` regenerates `public/Omar_Thompson_Resume.pdf` (needs `reportlab`). Keep it in step with `src/data.ts`.
- **Social image:** `python3 scripts/og_image.py` regenerates `public/og-image.png` (needs Pillow, and `npm install` for the fonts).

Deploys on Vercel as a Vite project (build `npm run build`, output `dist`). The previous static site is in git history before the rebuild.
