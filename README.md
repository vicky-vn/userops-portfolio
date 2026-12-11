# Vignesh Natarajan · AI UserOps portfolio

React, TypeScript, and Vite portfolio with an interactive professional experience timeline.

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

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts). The experience timeline reads from the `experience` array.

- Put a profile photo in `public/` and set `profilePicture.file` to its path relative to that folder, such as `profile.jpg`. Set `profilePicture.alt` if the photo needs a different description. Use `name.nickname` to change the opening name in the About greeting.
- Add experience, education, certifications, or projects to the matching array. Each entry needs a unique `id` and `title`. Add an organization, period, description, highlights, tags, or links as needed.
- Set an entry’s `icon` to an image path relative to `public/`. Certification badges live in `public/badges/` and organization wordmarks in `public/organizations/`.
- Add specific tools to a skill group’s `tools` array.
- Put a resume PDF in `public/` and set `resume.file` to its path relative to that folder, such as `resume.pdf`.
- Edit the footer email and profile links under `contact`. A profile link can include an `icon` path relative to `public/`.

The organization wordmarks identify the employers and schools in the timeline. Artwork sources are [Accenture](https://www.accenture.com/us-en), [Cognizant](https://www.cognizant.com/us/en/about-cognizant/media-files), [University of Windsor](https://www.uwindsor.ca/), and [SRM Institute of Science & Technology](https://seeklogo.com/vector-logo/381994/srm-institute-of-science-and-technology).

## Push to GitHub

Create an empty repository, then run:

```sh
git remote add origin <repository-url>
git push -u origin main
```

For a GitHub Pages project site under `/portfolio/`, use `npm run build -- --base=/portfolio/`. Replace that path if your repository uses another name. The deployable files are in `dist/`. [GitHub Pages deployment guide](https://vite.dev/guide/static-deploy.html#github-pages)
