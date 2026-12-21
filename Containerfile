# The one image every build and check runs in: locally (scripts/in-container.sh), in CI
# (.github/workflows/ci.yml, deploy.yml) and in VS Code / Codespaces (.devcontainer/).
# Same browsers, same Node, same dependencies for everyone. Podman and Docker both read this file.
# No check runs beside it on the bare runner: the Python tools of the gate (reuse for the licences,
# zizmor for the workflows) are installed here too, from scripts/python/requirements.txt.
#
# Base: Microsoft's Playwright image (Ubuntu 24.04 "noble", browsers in /ms-playwright).
# Its version MUST equal @playwright/test in package.json, and its Node major MUST equal .nvmrc
# (tests/unit/container.test.ts and the RUN below fail otherwise). Pinned by digest (multi-arch
# index); Dependabot's docker ecosystem proposes updates. A Playwright bump changes both files in
# one pull request: package.json + package-lock.json and the tag + digest here.
FROM mcr.microsoft.com/playwright:v1.66.1-noble@sha256:6e51ecafc37cbc4a35e851b5610767561f89e7f0de7d2e91032b74a24f854199

# .nvmrc. The base already ships this major; if a new base ever ships another one, the build
# stops here instead of quietly testing on a different Node.
ARG NODE_MAJOR=26

# unzip: sync-e2e unpacks the pinned PocketBase release (checksum-checked by the script itself).
# python3, python3-venv, libmagic1: the gate's Python tools (below; reuse reads file types with libmagic).
RUN set -eu; \
    have="$(node -p 'process.versions.node.split(".")[0]')"; \
    if [ "$have" != "$NODE_MAJOR" ]; then \
      echo "Base image has Node $have, .nvmrc wants $NODE_MAJOR: pick a matching base or install Node $NODE_MAJOR here (checksum-verified tarball)." >&2; \
      exit 1; \
    fi; \
    apt-get update; \
    apt-get install -y --no-install-recommends unzip python3 python3-venv libmagic1; \
    rm -rf /var/lib/apt/lists/*

# The gate's Python tools: every package at the version and hashes of the lock file, wheels only
# (nothing is built or run while installing). Their own folder, on the PATH of every command.
COPY scripts/python/requirements.txt /opt/python-tools/requirements.txt
RUN python3 -m venv /opt/python-tools \
    && /opt/python-tools/bin/pip install --no-cache-dir --disable-pip-version-check --require-hashes --only-binary=:all: \
       -r /opt/python-tools/requirements.txt
ENV PATH=/opt/python-tools/bin:$PATH

ENV SIMPLE_STEPS_CONTAINER=1 \
    NPM_CONFIG_UPDATE_NOTIFIER=false \
    NPM_CONFIG_FUND=false

# Dependencies, from the lockfile only: this layer is rebuilt only when package*.json changes.
# Owned by root, so the commands that run later (as pwuser) cannot change them.
# No package install scripts (.npmrc says so too): the usual way a hijacked package attacks.
WORKDIR /opt/simple-steps
COPY package.json package-lock.json .npmrc ./
RUN npm ci --ignore-scripts --no-audit --no-fund && npm cache clean --force

# Entrypoint: points the checkout's node_modules at the dependencies above, then runs the command.
COPY --chmod=755 scripts/container-link-deps.sh /usr/local/bin/ss-link-deps
RUN mkdir -p /work && chown pwuser:pwuser /work

# Non-root (pwuser comes with the base image, uid 1001). No secrets are ever baked in.
USER pwuser
WORKDIR /work
ENTRYPOINT ["/usr/local/bin/ss-link-deps", "--exec"]
CMD ["bash"]
