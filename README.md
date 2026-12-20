# Garv Agarwal · Personal Blogsite

An Astro personal blog for notes on data, analytics, and projects.

## Local development

Install Node.js 22.23.4 or newer. From PowerShell

```powershell
Set-Location C:\Personal_Blogsite
npm.cmd ci
npm.cmd run dev
```

Open the local address printed by Astro. To build and preview

```powershell
npm.cmd run build
npm.cmd run preview
```

## Publishing

The repository is configured for GitHub Pages at https://garvag02.github.io/. The workflow in .github/workflows/deploy.yml builds and deploys pushes to main. In the repository's Settings → Pages, select GitHub Actions as the source if it is not already configured.

After reviewing your changes and building successfully

```powershell
git status
git diff
git add .
git commit -m "Personalize blog site"
git push origin main
```

Check the repository's Actions tab for deployment progress. A push publishes changes once the workflow succeeds.

## Editing

- Site identity lives in src/consts.ts.
- Homepage and about copy live in src/pages.
- Shared styles live in src/styles/global.css.
- Add Markdown or MDX posts in src/content/blog.
- Project decisions and remaining preferences are in PROJECT_CONTEXT.md.
