#!/usr/bin/env bash
# Runs a command inside the project's pinned image (Containerfile) with this checkout mounted.
# This is the reference way to build and check: same Node, browsers and dependencies everywhere.
#
#   scripts/in-container.sh npm run gate     # everything CI runs
#   scripts/in-container.sh npm run build
#   scripts/in-container.sh                  # a shell inside
#
# Works with podman (rootless) or docker; picks podman when both are there. Choose with
# CONTAINER_ENGINE=docker. The image is built on first use and again whenever Containerfile,
# package.json, package-lock.json, .npmrc or scripts/python/requirements.txt change (its tag is a
# hash of them).
# SS_IMAGE=<tag>: use an image that is already built instead (skips the hash and the build).
# Files the command writes (dist/, .cache/ …) belong to you on the host, not to root.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

engine="${CONTAINER_ENGINE:-}"
if [ -z "$engine" ]; then
  if command -v podman >/dev/null 2>&1; then
    engine=podman
  elif command -v docker >/dev/null 2>&1; then
    engine=docker
  else
    echo "in-container: needs podman or docker (https://podman.io)" >&2
    exit 127
  fi
fi

image="${SS_IMAGE:-}"
if [ -z "$image" ]; then
  inputs=(Containerfile .dockerignore package.json package-lock.json .npmrc scripts/container-link-deps.sh scripts/python/requirements.txt)
  if command -v sha256sum >/dev/null 2>&1; then
    hash="$(cat "${inputs[@]}" | sha256sum)"
  else
    hash="$(cat "${inputs[@]}" | shasum -a 256)"
  fi
  image="localhost/simple-steps-dev:${hash:0:12}"
  if ! "$engine" image inspect "$image" >/dev/null 2>&1; then
    echo "in-container: building $image with $engine (first time takes a few minutes)" >&2
    "$engine" build -f Containerfile -t "$image" . >&2
  fi
fi

# A node_modules symlink (a worktree borrowing another checkout's packages for fast host runs)
# points nowhere inside the container, so the tmpfs below cannot be mounted on it. Set the link
# aside while the container runs and put it back afterwards.
link=""
if [ -L node_modules ]; then
  link="$(readlink node_modules)"
  rm node_modules
  echo "in-container: node_modules is a link to $link; set aside while the container runs" >&2
  trap 'rmdir node_modules 2>/dev/null; ln -sfn "$link" node_modules' EXIT
fi
# The tmpfs below needs a mount point; made here, so it belongs to you (not to the engine's root).
mkdir -p node_modules

args=(run --rm --init --pull=never
  -v "$root:/work" --security-opt label=disable
  -w /work
  # Chromium needs more shared memory than the 64 MB default.
  --shm-size=1g
  # Settings the scripts read, passed only when set on the host (GITHUB_REPOSITORY: the fork test
  # never skips in upstream's own CI, scripts/lib/fork-steps.mjs; GITHUB_EVENT_NAME: a unit test over
  # its time budget fails a pull request, tests/config/time-budget.ts).
  -e CI -e GITHUB_ACTIONS -e GITHUB_EVENT_NAME -e GITHUB_REPOSITORY -e NOINDEX -e SITE_CONFIG -e PW_PORT -e PW_WORKERS -e GATE_LESSONS)
# An empty tmpfs hides a host node_modules (maybe built for another OS); the entrypoint fills it
# with links to the image's dependencies. Podman would copy the host's in first (tmpcopyup): off.
tmpfs=/work/node_modules:rw,exec,mode=1777
if [ "$engine" = podman ]; then
  tmpfs+=,notmpcopyup
fi
args+=(--tmpfs "$tmpfs")
# A git worktree's .git is a file that names a folder of the main checkout (outside this mount):
# mount that git folder read-only at the same path, so git and the checks that read the history
# (i18n:status --strict, the fork test) see the whole history inside too.
if [ -f .git ]; then
  common="$(git rev-parse --path-format=absolute --git-common-dir 2>/dev/null || true)"
  if [ -n "$common" ] && [ -d "$common" ] && [ "${common#"$root"/}" = "$common" ]; then
    args+=(-v "$common:$common:ro")
  fi
fi
if [ "$engine" = podman ] && [ "$(podman info --format '{{.Host.Security.Rootless}}')" = true ]; then
  # Rootless podman: your user is pwuser (uid 1001) inside, so files on the mount stay yours.
  args+=(--userns=keep-id:uid=1001,gid=1001 --user 1001:1001)
else
  args+=(--user "$(id -u):$(id -g)" -e HOME=/tmp/home)
fi
if [ -t 0 ] && [ -t 1 ]; then
  args+=(-it)
fi

if [ -n "$link" ]; then
  "$engine" "${args[@]}" "$image" "$@"
else
  exec "$engine" "${args[@]}" "$image" "$@"
fi
