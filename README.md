# CK — Portfolio

A book-themed personal portfolio: chapters, a navy cover, cream pages. Built with **React + TypeScript + Vite** and **React Router**.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Edit content

| What | Where |
| --- | --- |
| GitHub / LinkedIn / resume / email links | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Resume PDF | put it at `public/resume.pdf` |
| Colours, fonts, layout | `src/styles.css` (theme variables at the top) |

Each project gets its own page at `/projects/<id>`. Add a project by adding an object to `projects.ts`.
A link left as `""` (LinkedIn, a project's `live` demo) hides its button automatically.

## Deploy on Vercel

1. Push this folder to GitHub.
2. In Vercel: **Add New → Project**, import the repo. It detects **Vite** automatically
   (build `npm run build`, output `dist`).
3. `vercel.json` sends every path to `index.html`, so `/projects/dukemeals` works on refresh.

## Structure

```
src/
  App.tsx              routes + scroll-to-section
  data/site.ts         your links
  data/projects.ts     project content
  components/
    Nav.tsx  Hero.tsx  Works.tsx  ProjectShot.tsx
    About.tsx  Notes.tsx  Footer.tsx  CaseStudy.tsx
  styles.css
```
