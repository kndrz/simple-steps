# Deploy: from a merged pull request to a live site

The site is plain files (`dist/`). Every push to `main` runs the gate; when it is green, the
**Deploy** workflow builds the site again and publishes it. Nobody uploads anything by hand.

```mermaid
flowchart LR
  PR[Pull request] -->|review + gate green| M[merge to main]
  M --> G[CI: gate]
  G -->|green| B[Deploy: build<br/>read-only, no secrets]
  B -->|PAGES_REPO not set,<br/>public repo| A[(a) GitHub Pages<br/>of this repo]
  B -->|PAGES_REPO=owner/site| R[(b) push to the<br/>Pages repo over SSH]
  R --> P[that repo serves it<br/>with GitHub Pages]
```

Files: `.github/workflows/ci.yml` (gate, then calls deploy), `.github/workflows/deploy.yml`,
`scripts/prepare-pages.mjs` (adds `CNAME`, `.nojekyll`, and noindex when asked). The gate and the
build both run inside the project's pinned image (`Containerfile`, via `scripts/in-container.sh`),
built fresh in each job; the publish jobs run no project code. The live site itself is plain files.

After publishing, the last job (**The live site lists this build's lessons**) reads the site back:
the lesson catalog at the canonical address of the built `lessons/` page must list the same lessons
as the build, and each lesson's page must answer 200 (it waits up to 10 minutes for Pages). Only a
green gate publishes: while the gate on `main` is red, the live site stays on the last green commit.
On 2026-12-21 three new lessons were on `main` but 404 online for that reason, until the next green
run; the README counted them (`tests/e2e/levels.spec.ts` checks the README against the built
catalog, this job the built catalog against the live one).

## Settings (repository → Settings → Secrets and variables → Actions)

| Name | Kind | Value | Effect |
|---|---|---|---|
| `PAGES_REPO` | variable | `owner/repo` | Mode (b): publish to that repo instead of this one |
| `PAGES_DEPLOY_KEY` | **environment** secret of `pages` | private SSH key | Mode (b): write access to `PAGES_REPO` only |
| `NOINDEX` | variable | `true` | Hidden test site, both modes: robots meta on every page, no sitemap, legal pages say "test site" while the operator is not filled in |
| `DEPLOY` | variable | `false` | Publish nothing (a fork used only for pull requests) |
| `LIVE_CHECK` | variable | `false` | Skip reading the published site back (a site behind a login, or served from elsewhere) |

**A public build needs a real operator.** Without `NOINDEX=true` the build stops while
`site.config.yaml` still has a template value (`Your Name`, `…@example.org`, `Your hosting
provider` …): nobody may publish a privacy notice with fake details. Locally: `npm run build`
is the public build, `npm run build:test` (= `NOINDEX=true npm run build`) the hidden one.

**Search engines.** A public build writes `sitemap.xml` (every language's home, lessons, lesson
pages and info pages) and a `robots.txt` that names it. A test build has no sitemap; its
`robots.txt` still allows crawling, because a crawler that is turned away never reads the
`noindex` meta and may list bare links anyway.

## Mode (a): public repository, its own GitHub Pages (zero config)

For a public fork. Nothing to configure in the workflow.

**Example: the Lithuanian site (Ir aš moku)** runs this way: this repository's own GitHub Pages,
custom domain `irasmoku.lt` (A and AAAA records to GitHub Pages, `www` CNAME to `<user>.github.io`, domain verified in the GitHub account) with HTTPS enforced, the variable `NOINDEX=true` while
it is in its test phase, and no `PAGES_REPO`.

1. In `site.config.yaml` set `url` and `basePath` (or run `npm run setup`):
   with your own domain `url: https://pasosfaciles.es`, `basePath: /`;
   without one `url: https://<you>.github.io`, `basePath: /<repo>/` (`npm run setup -- --github-pages you/repo`).
2. Repository → **Settings → Pages → Source: GitHub Actions**. On a fork, also **Actions → enable workflows**.
3. Push to `main`. The site is live a few minutes later; the URL is on the Deploy run.
4. Own domain: **Settings → Pages → Custom domain**, then at your registrar a `CNAME` record from
   `www`/your subdomain to `<you>.github.io` (or `A`/`AAAA` records for the bare domain, see
   [GitHub's list](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)).
   Tick **Enforce HTTPS** once the certificate is ready.

A private repository without `PAGES_REPO` publishes nothing (the jobs are skipped).

## Mode (b): private source repository, separate public Pages repository

For a fork that keeps its source private (for example while the lessons are prepared). The
Pages repo holds only built files.

One-time setup (about 5 minutes, needs admin on both repos):

1. **Create the Pages repo** (public, empty is fine), e.g. `you/pasos-site`. Its
   **Settings → Pages → Source: Deploy from a branch → `main` / root**. Custom domain there, as in (a) step 4.
2. **Make a deploy key** on your computer (no passphrase, used only by CI):
   ```bash
   ssh-keygen -t ed25519 -N "" -C "deploy simple-steps → pasos-site" -f pages_deploy_key
   ```
3. **Pages repo → Settings → Deploy keys → Add deploy key**: title `simple-steps CI`, paste
   `pages_deploy_key.pub`, tick **Allow write access**.
4. **Source repo → Settings → Environments → New environment `pages`**:
   - **Deployment branches and tags → Selected branches → add `main`** (only `main` may use it);
     optional: **Required reviewers** (a person approves every publish);
   - **Environment secrets → Add**: `PAGES_DEPLOY_KEY` = the whole content of `pages_deploy_key`
     (the private one). Not a repository secret: those can be read by a workflow pushed on any
     branch by anyone with write access; an environment secret only by jobs that run on `main`.
   - **Settings → Secrets and variables → Actions → Variables → New**: `PAGES_REPO` =
     `you/pasos-site`; optional `NOINDEX` = `true` while testing.
5. Delete both key files from your computer: `rm pages_deploy_key pages_deploy_key.pub`.
6. Run it: **Actions → Deploy → Run workflow** on `main` (or push to `main`).

The key can only push to that one repo. To revoke: delete the deploy key in the Pages repo.

## By hand

```bash
scripts/deploy-pages.sh you/pasos-site --noindex    # build + push with your own git login
```

## Rollback

- Revert the bad commit on `main` (`git revert <sha>`, pull request, merge): the site follows.
- Faster, both modes: open an older green **Gate** run on `main` (Actions → Gate), and re-run its
  **Deploy** jobs. They rebuild and publish that run's commit.

## Security headers

GitHub Pages sends no security headers and ignores `public/_headers`. What the site does there
instead: the per-page `<meta>` Content-Security-Policy (no inline code, Trusted Types, only this
site's own origin), `<meta name="referrer" content="no-referrer">`, and `frame-guard.js`, a
same-origin script in every page's `<head>` that hides the page when another site puts it in a
frame (clickjacking). Missing there, and only possible as real headers: `frame-ancestors`,
`X-Frame-Options`, `X-Content-Type-Options: nosniff`, HSTS, `Permissions-Policy`. For the public
launch prefer a host that sends them (`public/_headers` on Netlify / Cloudflare Pages, or the
nginx block below).

## Other hosts

The build is the same everywhere: `npm ci && npm run build`, publish `dist/`.

- **Netlify:** build command `npm run build`, publish directory `dist`, Node version from `.nvmrc`.
  `public/_headers` is applied automatically.
- **Cloudflare Pages:** framework preset *Astro* (build `npm run build`, output `dist`). `_headers` applies.
- **Any web server:** copy `dist/` to the web root (`rsync -a --delete dist/ server:/var/www/site/`).
  Turn on HTTPS. Headers, for nginx:

  ```nginx
  server {
    listen 443 ssl;
    http2 on;
    server_name pasosfaciles.es;
    root /var/www/site;
    # The per-page Content-Security-Policy is a <meta> tag; these add what a meta tag cannot.
    add_header Content-Security-Policy "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" always;
    add_header X-Frame-Options DENY always;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy no-referrer always;
    add_header Permissions-Policy "accelerometer=(), browsing-topics=(), camera=(), display-capture=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), usb=()" always;
    add_header Cross-Origin-Opener-Policy same-origin always;
    add_header Strict-Transport-Security "max-age=31536000" always;
    access_log /var/log/nginx/site.log combined buffer=32k;   # rotate within your privacy notice's retention
    location / { try_files $uri $uri/index.html =404; }
    error_page 404 /404.html;
  }
  ```

  Caddy: `header` directives with the same values; `file_server` + `try_files {path} {path}/index.html`.

## Old addresses

Until 2026-12-13 the default language had its own folder (`/lt/lessons/…`); now it is the root
(`/lessons/…`, [ARCHITECTURE.md](ARCHITECTURE.md#addresses)). Static hosts have no server
redirects, so the build writes a small forwarding page for every old address (`dist/lt/…`, meta
refresh + `rel=canonical`, keeps `?query` and `#hash`). That works everywhere, GitHub Pages
included. Hosts that read a `_redirects` file (Netlify, Cloudflare Pages) can answer with a real
301 instead; put this in `public/_redirects` (replace `lt` with your `defaultLocale`, and prefix
both sides with your `basePath` if it is not `/`):

```text
/lt/*  /:splat  301
```

nginx: `location ^~ /lt/ { rewrite ^/lt/(.*)$ /$1 permanent; }`. Browsers keep the `#hash` on a
301, so progress-card links still work.

Pick a host in the EU if you serve EU learners, accept its data processing agreement, and name it in
`legal.hostingProvider`. Keep server logs short (the privacy notice says how long).
