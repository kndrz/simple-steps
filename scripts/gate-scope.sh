#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Which lessons a Gate run walks page by page (.github/workflows/ci.yml, the scope job).
#
# A pull request that changes nothing but lessons' own files walks only those lessons' pages in the per-page
# browser checks (tests/e2e/helpers.ts › inScope), in six browser jobs instead of eight: those pages in one part, refit, and
# the others in the same four parts as every lesson (ten lessons at most; more walk every lesson). Lessons' own files: their folders
# (content/<lang>/lessons/<id>/), the pictures they name (public/media/, public/third-party/, with their .license),
# and the notes beside them (changes/, docs/, CHANGELOG.md, README.md). Any other file (capture/ too: its marks and
# numbers feed every lesson's screenshots), or a run that is not a pull request (main, by hand), walks every lesson
# in eight jobs.
#
# A lesson also shows on other lessons' pages: the ones that name it (a detour, a link) are walked with it. Its
# title, level, order or skills reach still more pages (the lists, "learn this first", the next lesson): the lists
# are no lesson's pages, so they are always walked, and main walks every page after the merge, before it deploys.
#
# Reads the list of changed files with git (HEAD is the pull request's merge commit, HEAD^1 is main); runs no
# project code. Writes `lessons` (comma-separated ids; empty: every lesson; `none`: no lesson's pages) and
# `matrix` (the browser jobs) to $GITHUB_OUTPUT, or prints them.
set -euo pipefail

out="${GITHUB_OUTPUT:-/dev/stdout}"
full='[{"tests":"refit","part":1,"of":1},{"tests":"pages","part":1,"of":3},{"tests":"pages","part":2,"of":3},{"tests":"pages","part":3,"of":3},{"tests":"others","part":1,"of":4},{"tests":"others","part":2,"of":4},{"tests":"others","part":3,"of":4},{"tests":"others","part":4,"of":4}]'
# The others take as long as for every lesson (about 0.33 min a lesson): all tests in two parts ran past the 40-minute cap
# (PR 449, 2026-12-27), so a lesson's pull request keeps the same others parts as full.
one='[{"tests":"refit","part":1,"of":1},{"tests":"pages","part":1,"of":1},{"tests":"others","part":1,"of":4},{"tests":"others","part":2,"of":4},{"tests":"others","part":3,"of":4},{"tests":"others","part":4,"of":4}]'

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
    changes/* | docs/* | CHANGELOG.md | README.md) ;;
    *) whole "$f is not a lesson's own file" ;;
  esac
done <<<"$files"

# The lessons that name a changed one (a detour to it, a link to its pages): walked with it. The id was checked
# (letters, digits, hyphens), so it is safe in the pattern.
for id in "${!ids[@]}"; do
  [[ "$id" =~ ^[A-Za-z0-9-]+$ ]] || whole "unexpected lesson folder '$id'"
  while IFS= read -r used; do
    other="${used#content/*/lessons/}"
    ids["${other%%/*}"]=1
  done < <(grep -rlE -- "^[^#]*\b$id\b" content/*/lessons/ 2>/dev/null || true) # not in a # comment: shown nowhere
done

# One pages part walks a few lessons well inside the cap; 35 lessons in scope (PR 406) ran past it. More than ten: every job.
[ "${#ids[@]}" -le 10 ] || whole "${#ids[@]} lessons in scope, more than two jobs walk inside the cap"

list=""
for id in "${!ids[@]}"; do
  # Lesson ids are folder names: letters, digits and hyphens only.
  [[ "$id" =~ ^[A-Za-z0-9-]+$ ]] || whole "unexpected lesson folder '$id'"
  list="${list:+$list,}$id"
done
lessons="${list:-none}"
echo "Lessons' own files only: walking $lessons" >&2
{ echo "lessons=$lessons"; echo "matrix=$one"; } >>"$out"
