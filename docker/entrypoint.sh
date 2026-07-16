#!/bin/sh
set -e

# Mesmo fluxo do INSTRUCOES (local), no boot do container.
# CI=true evita prompts interativos do `migrate dev`.

echo "→ prisma migrate dev"
CI=true npx prisma migrate dev

echo "→ prisma generate"
npx prisma generate

echo "→ prisma db seed"
npx prisma db seed

echo "→ starting app"
exec "$@"
