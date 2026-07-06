# MiniRouter Competition

Competition site for the MiniRouter optimization challenge.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## GitHub Pages

The app is configured for GitHub Pages with a relative Vite base and a hash-based router, so it can be hosted from the repository Pages URL without extra rewrites.

Deployment is handled by the GitHub Actions workflow in `.github/workflows/pages.yml`. To publish:

1. Enable GitHub Pages for the repository.
2. Set the source to GitHub Actions.
3. Push changes to `main`.

The build output is static and includes the `.nojekyll` marker so Pages serves the generated assets directly.

If you prefer a manual publish flow, run `npm run deploy` after configuring GitHub credentials for the repo.
