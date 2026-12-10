# Vignesh Natarajan · AI UserOps portfolio

React, TypeScript, and Vite portfolio with a 3D Portfolio Guide for Skills, Experience, and Resume.

## Run locally

```sh
npm ci
npm run dev
```

Use Node 22.12+ or a newer supported release. To build and preview the production files:

```sh
npm run build
npm run preview
```

## Update the profile

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts). The guide reads from the same data as the page.

- Add experience, education, certifications, hackathons, or projects to the matching array. Each entry needs a unique `id` and `title`. Add an organization, period, description, highlights, tags, or links as needed.
- Add specific tools to a skill group’s `tools` array.
- Put a resume PDF in `public/` and set `resume.file` to its path relative to that folder, such as `resume.pdf`.
- Add a contact email and any profile links under `contact`.

## Push to GitHub

Create an empty repository, then run:

```sh
git remote add origin <repository-url>
git push -u origin main
```

For a GitHub Pages project site under `/portfolio/`, use `npm run build -- --base=/portfolio/`. Replace that path if your repository uses another name. The deployable files are in `dist/`. [GitHub Pages deployment guide](https://vite.dev/guide/static-deploy.html#github-pages)
