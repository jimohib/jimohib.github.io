# jimohib.github.io

Personal website of Ibrahim Jimoh — https://jimohib.github.io

Built with Vite, React, TypeScript, Tailwind CSS and Framer Motion.

## Develop

```sh
npm install
npm run dev      # http://localhost:8080
npm run lint
```

Blog posts live in `src/data/blog.ts` (Markdown content).

## Deploy

GitHub Pages serves the `docs/` folder of the `main` branch.

```sh
npm run build    # writes a fresh build to docs/ (old files are removed) plus docs/404.html
npm run preview  # optional: check the build locally
git add docs && git commit -m "Build site" && git push
```

`docs/404.html` is a copy of `index.html`, so client-side routes such as `/blog` still load when opened directly.
