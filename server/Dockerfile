# Simple Steps backend: PocketBase (pinned) + our migrations and hooks.
# Build context: server/. Run `npm run build:server` first (writes server/generated/).
# Base image pinned by digest (Dependabot's docker ecosystem proposes updates).
FROM alpine:3.25.0@sha256:69447917796609cfd4bc55d0e4989e311549510ca3c5ee4eb768e25dce5f78bc

ARG PB_VERSION=0.40.6
ARG PB_SHA256_AMD64=0e1f609158ed945f809f8a02ae012aa0427129c66ebb63c1aee76f2c0309373f
ARG PB_SHA256_ARM64=d22c66ceb67ca92b7d767f36d826e848a276bcfa3c197ead20bf87c42208984f
ARG TARGETARCH=amd64

RUN set -eu; \
    apk add --no-cache ca-certificates tzdata; \
    case "$TARGETARCH" in \
      amd64) sum="$PB_SHA256_AMD64" ;; \
      arm64) sum="$PB_SHA256_ARM64" ;; \
      *) echo "unsupported arch $TARGETARCH" >&2; exit 1 ;; \
    esac; \
    wget -q -O /tmp/pb.zip "https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_${TARGETARCH}.zip"; \
    echo "${sum}  /tmp/pb.zip" | sha256sum -c -; \
    mkdir -p /pb/pb_data; \
    unzip -q /tmp/pb.zip pocketbase -d /pb; \
    rm /tmp/pb.zip; \
    adduser -D -H -u 10001 pb; \
    chown pb:pb /pb/pb_data

COPY pb_migrations /pb/pb_migrations
COPY pb_hooks /pb/pb_hooks
COPY generated /pb/generated
COPY entrypoint.sh /pb/entrypoint.sh

USER pb
WORKDIR /pb
VOLUME /pb/pb_data
EXPOSE 8090
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8090/api/health || exit 1
ENTRYPOINT ["/bin/sh", "/pb/entrypoint.sh"]
