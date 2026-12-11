# Vignesh Natarajan · AI UserOps portfolio

React, TypeScript, and Vite portfolio with an interactive professional experience timeline.

## 1. Pull the latest version

Open a terminal in the `UserOps_Portfolio` folder. If `git status --short` lists any local edits, review them before switching branches or pulling.

```sh
git status --short
git switch main
git pull --ff-only origin main
```

## 2. Update your profile

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts). It contains your hero text, About, skills, work history, education, projects, certifications, and contact links.

- **Profile picture.** Put the new image in `public/` and set `profilePicture.file` to its exact filename, such as `headshot.jpg`. Update `profilePicture.alt` if the image needs a different description. A square JPG works well.
- **Résumé.** Put the new PDF in `public/` and set `resume.file` to its exact filename, such as `Vignesh_Natarajan_Resume.pdf`. Both the View and Download buttons use this field.
- **Name and headline.** Set `name.nickname` for the About greeting. Edit `roles` and `headline` to update the hero.
- Add experience, education, certifications, or projects to the matching array. Each entry needs a unique `id` and `title`. Add an organization, period, description, highlights, tags, or links as needed.
- Set an entry’s `icon` to an image path relative to `public/`. Certification badges live in `public/badges/` and organization wordmarks in `public/organizations/`.
- Add specific tools to a skill group’s `tools` array.
- Edit the footer email and profile links under `contact`. A profile link can include an `icon` path relative to `public/`.

## 3. Preview and build locally

Use Node.js 24 to match the Pages workflow. Install the dependencies and start the local preview.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. Check the updated content, photo, and both résumé buttons. Press **Ctrl+C** to stop the preview, then run the same build GitHub Pages uses.

```sh
npm run build -- --base=/userops-portfolio/
```

## 4. Commit, push, and check the deployment

Stage your profile edits and assets, then review the staged file list.

```sh
git add -A -- src/data/portfolio.ts public/
git diff --cached --stat
```

Once the list contains the files you intend to publish, commit and push.

```sh
git commit -m "Update portfolio profile"
git push origin main
```

Every push to `main` starts the **Deploy portfolio to GitHub Pages** workflow. Wait for both **build** and **deploy** to succeed, then open the live site and check your changes. If a job fails, open it and read the first failing step. [Deployment runs](https://github.com/vicky-vn/userops-portfolio/actions/workflows/pages.yml) · [Live portfolio](https://vicky-vn.github.io/userops-portfolio/)

## 5. Roll back a published change

Start from the repository root on `main` with a clean working tree. Pull the latest commits with `git pull --ff-only origin main` before either rollback.

### Undo one bad commit

Use `git log --oneline -10` to find the commit that introduced the problem. Replace `BAD_SHA` with its commit ID.

```sh
git revert --no-edit BAD_SHA
npm run build -- --base=/userops-portfolio/
```

Once the build passes, run `git push origin main`. Git records the reversal as a new commit, and GitHub Pages deploys it. If Git reports a conflict and you want to stop, run `git revert --abort`. [Git revert reference](https://git-scm.com/docs/git-revert)

### Restore an entire known-good version

Use this when you want the whole site back as it was. Replace `GOOD_SHA` with the commit ID from a successful deployment. This restores the tracked files from that version, including its photo, PDF, and workflow.

```sh
git restore --source=GOOD_SHA --staged --worktree -- .
git diff --cached --stat
npm run build -- --base=/userops-portfolio/
```

Review the staged changes and confirm the build passes before you commit and push.

```sh
git commit -m "Restore last working portfolio"
git push origin main
```

Wait for Pages to finish deploying and verify the live site again. [Deployment runs](https://github.com/vicky-vn/userops-portfolio/actions/workflows/pages.yml)

## Artwork sources

The timeline uses employer and school wordmarks from [Accenture](https://www.accenture.com/us-en), [Cognizant](https://www.cognizant.com/us/en/about-cognizant/media-files), [University of Windsor](https://www.uwindsor.ca/), and [SRM Institute of Science & Technology](https://seeklogo.com/vector-logo/381994/srm-institute-of-science-and-technology).
