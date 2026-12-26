# Anshu Kumar - React Portfolio

Sections: About Me, Projects, Skills, Resume and Contact.

**Live site (after deployment):** https://andy899898.github.io/portfolio_assignment/
**Repository:** https://github.com/andy899898/portfolio_assignment

## Development
    npm install
    npm run dev

Personal details are in `src/data.js`. Replace `public/resume.pdf` and the project images.

## Performance
- `React.lazy`, `Suspense` and IntersectionObserver load sections as they approach the screen.
- Images use `loading="lazy"`.
- `vite build` minifies JavaScript and CSS.

## Production build
    npm run build
    npm run preview

## Deployment (GitHub Pages)
1. Push this folder to a GitHub repository (branch `main`).
2. In Settings > Pages, set Source to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys the site. If the first run happened before step 2, re-run it from the Actions tab.

### Custom domain and SSL (optional, needs a domain you own)
1. Enter the domain in Settings > Pages > Custom domain.
2. At your DNS provider, add a CNAME record for `www` pointing to `<username>.github.io`.
3. When the certificate is ready, enable **Enforce HTTPS**. The default github.io address already supports HTTPS.

## Testing
| Check | Result |
|---|---|
| Production build | Successful |
| Chromium at 375, 768 and 1280 px | No page errors or horizontal overflow; nav links, images and resume file work |
| Firefox, Safari, Edge | To do |
| Real phone and tablet | To do |
| Deployed site | To do |

## Challenges and solutions
- **Nav links to lazy sections:** an unloaded section had no target, so a wrapper with the `id` is always rendered.
- **Asset paths on GitHub Pages:** project sites live in a subfolder, so Vite uses a relative `base`.

## Screenshots (local production build)
![Desktop](docs/screenshots/desktop.png)
![Tablet](docs/screenshots/tablet.png)
![Mobile](docs/screenshots/mobile.png)
