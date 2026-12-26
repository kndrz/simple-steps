#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Which lessons a Gate run walks page by page (.github/workflows/ci.yml, the scope job).
#
# A pull request that changes nothing but lessons' own files walks only those lessons' pages in the per-page
# browser checks (tests/e2e/helpers.ts › inScope), in two browser jobs instead of four. Lessons' own files: their folders
# (content/<lang>/lessons/<id>/), the pictures they name (public/media/, public/third-party/, with their .license),
# and the notes beside them (changes/, docs/, capture/, CHANGELOG.md, README.md). Any other file, or a run that is
# not a pull request (main, by hand), walks every lesson in four jobs.
#
# Reads the list of changed files with git (HEAD is the pull request's merge commit, HEAD^1 is main); runs no
# project code. Writes `lessons` (comma-separated ids; empty: every lesson; `none`: no lesson's pages) and
# `matrix` (the browser jobs) to $GITHUB_OUTPUT, or prints them.
set -euo pipefail

out="${GITHUB_OUTPUT:-/dev/stdout}"
full='[{"tests":"refit","part":1,"of":1},{"tests":"pages","part":1,"of":2},{"tests":"pages","part":2,"of":2},{"tests":"others","part":1,"of":3},{"tests":"others","part":2,"of":3},{"tests":"others","part":3,"of":3}]'
one='[{"tests":"all","part":1,"of":2},{"tests":"all","part":2,"of":2}]'

whole() {
  echo "Every lesson: $1" >&2
  { echo "lessons="; echo "matrix=$full"; } >>"$out"
  exit 0
}

[ "${EVENT:-}" = pull_request ] || whole "not a pull request (${EVENT:-none})"
files="$(git diff --name-only HEAD^1 HEAD)" || whole "no diff against main"
[ -n "$files" ] || whole "no changed files"

declare -A ids=()
while IFS= read -r f; do
  case "$f" in
    content/*/lessons/*/*)
      id="${f#content/*/lessons/}"
      id="${id%%/*}"
      ids["$id"]=1
      ;;
    public/media/* | public/third-party/*)
      # The lessons that name this picture (its .license goes with it): in any language.
      ref="${f#public/}"
      ref="${ref%.license}"
      while IFS= read -r used; do
        id="${used#content/*/lessons/}"
        ids["${id%%/*}"]=1
      done < <(grep -rlF -- "$ref" content/*/lessons/ 2>/dev/null || true)
      ;;
    changes/* | docs/* | capture/* | CHANGELOG.md | README.md) ;;
    *) whole "$f is not a lesson's own file" ;;
  esac
done <<<"$files"

list=""
for id in "${!ids[@]}"; do
  # Lesson ids are folder names: letters, digits and hyphens only.
  [[ "$id" =~ ^[A-Za-z0-9-]+$ ]] || whole "unexpected lesson folder '$id'"
  list="${list:+$list,}$id"
done
lessons="${list:-none}"
echo "Lessons' own files only: walking $lessons" >&2
{ echo "lessons=$lessons"; echo "matrix=$one"; } >>"$out"
