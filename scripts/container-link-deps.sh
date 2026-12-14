#!/bin/sh
# Entrypoint of the dev image (Containerfile). The dependencies live in the image
# (/opt/simple-steps/node_modules, from package-lock.json); the checkout is mounted from the host.
# This fills the checkout's node_modules with links to them, then runs the command (--exec …).
# scripts/in-container.sh puts an empty tmpfs over node_modules first, so an install on the host
# (maybe for another OS) is hidden and never mixed with the image's.
set -eu
deps=/opt/simple-steps/node_modules
nm="$PWD/node_modules"
if [ -f package.json ] && [ -d "$deps" ]; then
  if [ ! -e "$nm" ] || [ -z "$(ls -A "$nm")" ] || [ -f "$nm/.in-container" ]; then
    mkdir -p "$nm"
    find "$nm" -mindepth 1 -maxdepth 1 -type l -delete
    for entry in "$deps"/* "$deps"/.[!.]*; do
      [ -e "$entry" ] || continue
      ln -s "$entry" "$nm/${entry##*/}"
    done
    : >"$nm/.in-container"
  else
    echo "ss-link-deps: $nm is an install from outside the image; using it as it is." >&2
  fi
fi
if [ "${1:-}" = --exec ]; then
  shift
  exec "$@"
fi
