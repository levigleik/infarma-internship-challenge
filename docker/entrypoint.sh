#!/bin/sh
set -e

# Aguarda o Postgres (docker compose healthcheck já cobre o happy path)
echo "→ prisma migrate deploy"
npx prisma migrate deploy

echo "→ prisma generate"
npx prisma generate

echo "→ prisma db seed"
npx prisma db seed

echo "→ starting app"
exec "$@"
