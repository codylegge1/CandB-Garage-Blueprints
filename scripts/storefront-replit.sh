#!/bin/bash
# Replit entry point for the C&B Garage storefront (Next.js + Prisma + Postgres).
# Usage: scripts/storefront-replit.sh <dev|build|start>
set -e
cd "$(dirname "$0")/../artifacts/cb-garage-storefront"

if [ -z "$DATABASE_URL" ]; then
  echo "DATABASE_URL is not set. Create a Postgres database in Replit (Tools > Database) or add the secret." >&2
  exit 1
fi
if [ -z "$AUTH_SECRET" ]; then
  echo "AUTH_SECRET is not set. Add it under Tools > Secrets (any long random string)." >&2
  exit 1
fi

if [ -z "$NEXT_PUBLIC_APP_URL" ]; then
  if [ -n "$REPLIT_DOMAINS" ]; then
    export NEXT_PUBLIC_APP_URL="https://${REPLIT_DOMAINS%%,*}"
  elif [ -n "$REPLIT_DEV_DOMAIN" ]; then
    export NEXT_PUBLIC_APP_URL="https://$REPLIT_DEV_DOMAIN"
  fi
fi

install_deps() {
  npm install --no-audit --no-fund
}

prepare_db() {
  npx prisma migrate deploy
  npm run seed:if-empty
}

case "${1:-dev}" in
  dev)
    install_deps
    prepare_db
    exec npm run dev
    ;;
  build)
    install_deps
    npx prisma generate
    npx prisma migrate deploy
    exec npx next build
    ;;
  start)
    prepare_db
    exec npm run start
    ;;
  *)
    echo "Usage: $0 <dev|build|start>" >&2
    exit 1
    ;;
esac
