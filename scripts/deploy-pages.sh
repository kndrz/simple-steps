#!/usr/bin/env bash
# Build the site and publish the static files to a separate GitHub Pages repo, by hand.
# CI does the same on every push to main (.github/workflows/deploy.yml); see docs/DEPLOY.md.
#   scripts/deploy-pages.sh OWNER/PAGES-REPO [--noindex]
# - Custom domain comes from `url` in site.config.yaml (written to CNAME).
# - --noindex: hide from search engines while testing (robots.txt + meta robots on every page).
# - The pages repo holds only built files, so the source repo can stay private.
set -euo pipefail
target="${1:?usage: deploy-pages.sh OWNER/PAGES-REPO [--noindex]}"; noindex="${2:-}"
root="$(cd "$(dirname "$0")/.." && pwd)"; cd "$root"
# A test build (NOINDEX) may still carry template operator values; a public build may not (astro.config.ts).
if [ "$noindex" = "--noindex" ]; then export NOINDEX=true; fi
npm run build
out="$(mktemp -d)"
node scripts/prepare-pages.mjs --out "$out" ${noindex:+"$noindex"}
cd "$out"; git init -q -b main; git add -A
git -c user.name="$(git -C "$root" config user.name || echo deploy)" -c user.email="$(git -C "$root" config user.email || echo deploy@localhost)" commit -qm "Deploy $(git -C "$root" rev-parse --short HEAD)"
git push -qf "https://github.com/$target.git" main
echo "Deployed to $target"
