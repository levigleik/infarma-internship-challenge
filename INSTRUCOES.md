# Instruções da solução

## Linguagem

**TypeScript** (com **Next.js** no front e nas rotas de API).

Banco: **PostgreSQL** via **Prisma** (adapter `pg` — pronto para Vercel).

---

## Como rodar (local)

Requisitos: **Node.js 20+** e **PostgreSQL** (via Docker Compose ou instância própria).

Gerenciador de pacotes: **npm**. Também funciona com **yarn** ou **bun**.

Na raiz do projeto:

### 1. Instalar dependências

```bash
# npm
npm install

# yarn
yarn install

# bun
bun install
```

### 2. Variáveis de ambiente

Há um `env.example` no repositório. Renomeie (ou copie) para `.env`:

```bash
cp env.example .env
# (ou: mv env.example .env)
```

As variáveis são validadas com Zod em `src/lib/env.ts`.  
Se omitir `DATABASE_URL`, usa o default local:

`postgresql://infarma:infarma@localhost:5432/infarma?schema=public`

### 3. Subir o PostgreSQL (Docker)

```bash
# npm
npm run docker:db

# yarn
yarn docker:db

# bun
bun run docker:db

# ou:
docker compose up -d db
```

### 4. Aplicar migrations

```bash
# npm
npx prisma migrate dev

# yarn
yarn prisma migrate dev

# bun
bunx prisma migrate dev
```

### 5. Gerar o client do Prisma (e schemas Zod) — **não pule esta etapa**

Gera o client em `prisma/generated` e os schemas Zod usados pela API/validação.

```bash
# npm
npx prisma generate

# yarn
yarn prisma generate

# bun
bunx prisma generate
```

### 6. Popular com os dados de exemplo do desafio

```bash
# npm
npx prisma db seed

# yarn
yarn prisma db seed

# bun
bunx prisma db seed
```

### 7. Subir a aplicação

```bash
# npm
npm run dev

# yarn
yarn dev

# bun
bun run dev
```

Abra no navegador: [http://localhost:3000](http://localhost:3000)

---

## Como rodar (Docker completo — app + Postgres)

Requisitos: **Docker** e **Docker Compose**.

```bash
# npm
npm run docker:up

# yarn
yarn docker:up

# bun
bun run docker:up

# ou:
docker compose up --build -d
```

A app sobe em [http://localhost:3000](http://localhost:3000).

No start do container da app:

1. `prisma migrate deploy`
2. `prisma generate`
3. `prisma db seed`
4. `npm start`

```bash
# logs
npm run docker:logs

# parar
npm run docker:down
```

---

## Deploy na Vercel

1. Conecte o repositório e use esta branch.
2. Crie um banco Postgres (Neon, Vercel Postgres, Supabase, etc.).
3. Em **Settings → Environment Variables**, defina:

   - `DATABASE_URL` = connection string do provedor (com `sslmode=require` se necessário)

4. Build Command (padrão do `package.json`):

   ```bash
   prisma generate && next build
   ```

   (`postinstall` também roda `prisma generate`.)

5. Após o primeiro deploy (ou via CLI), aplique migrations e seed:

   ```bash
   # com DATABASE_URL de produção no ambiente
   npx prisma migrate deploy
   npx prisma db seed
   ```

   Ou configure um comando de build que inclua migrate (se preferir):

   ```bash
   prisma migrate deploy && prisma generate && next build
   ```

---

## Documentação da API (OpenAPI / Swagger)

- Spec JSON: [http://localhost:3000/api/openapi](http://localhost:3000/api/openapi)
- UI moderna (Scalar): [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- UI clássica (Swagger UI): [http://localhost:3000/swagger](http://localhost:3000/swagger)

A documentação interativa (`/api-docs`, `/swagger`) usa o spec gerado em runtime a partir dos schemas Zod (`GET /api/openapi`).

Opcional — gerar artefatos estáticos (não versionados; estão no `.gitignore`):

```bash
# npm
npm run openapi:generate

# yarn
yarn openapi:generate

# bun
bun run openapi:generate
```

---

## Desafio SQL (bônus)

Arquivo: `prisma/query-bonus-saidas.sql`

```sql
-- busca só saídas, da maior pra menor
SELECT *
FROM transacoes
WHERE tipo = 'saida'
ORDER BY valor DESC;
```

Filtro em `tipo = 'saida'` e ordenação por `valor DESC` (maior → menor).

---

## Como estruturei

Separei em camadas simples:

1. **Banco** – model `Transaction` no Prisma (`IN` / `OUT`, valor, descrição) em **PostgreSQL**.
2. **API** – CRUD em `/api/transaction` com validação Zod (valor > 0 e descrição obrigatória).
3. **Front** – dashboard com:
   - saldo final (entradas − saídas)
   - card do maior gasto (maior `OUT`)
   - form de cadastro
   - tabela com edição e exclusão em modal

O cálculo de saldo e do maior gasto roda a partir da lista de transações retornada pela API (mesma ideia do enunciado, só que com dados persistidos em vez de array fixo no código).
