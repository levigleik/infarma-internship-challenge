#!/bin/sh
set -e

# Garante schema alinhado às migrations (dev.db já pode vir com dados de exemplo)
echo "→ prisma migrate deploy"
npx prisma migrate deploy

echo "→ starting app"
exec "$@"
