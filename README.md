# probe-sub

A static landing page used only to verify that a subdomain resolves and serves content.

## Files

- `index.html` – semantic page: hero, description, one CTA, hostname display
- `styles.css` – responsive minimalist styles, CSS reveal and button transitions, `prefers-reduced-motion` support
- `script.js` – IntersectionObserver reveals and `window.location.hostname` display
- `.gitignore` – OS/editor files only
- `README.md` – this file

## How it is served

GitHub Pages is configured with source = `main` branch (root). Files are served as-is:
there is no build step, and pushing to `main` publishes the site. The subdomain is the
custom domain/host pointing at the Pages site.

## Run locally

Open the file directly:

```
open index.html
```

Or serve it over HTTP:

```
python3 -m http.server 8080
```

Then visit http://localhost:8080.

## Verify

- [ ] Page loads on the target subdomain over HTTPS
- [ ] Hostname text on the page equals the address bar host
- [ ] No horizontal scroll at 360px width
- [ ] DevTools console shows zero errors
- [ ] With reduced motion enabled, content is visible without animation
- [ ] Repo contains no `package.json`, framework, or infra files
