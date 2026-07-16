# Instruções da solução

## Linguagem

**TypeScript** (com **Next.js** no front e nas rotas de API).

Banco: **SQLite** via **Prisma**.

---

## Como rodar

Requisitos: **Node.js 20+**.

Gerenciador de pacotes: **npm** (principal). Também funciona com **yarn** ou **bun**.

Na raiz do projeto:

### 1. Instalar dependências

```bash
# npm (principal)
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

As variáveis são validadas com Zod em `src/lib/env.ts`. Se pular esse passo, o fallback `DATABASE_URL="file:./dev.db"` (SQLite local) é aplicado e o Prisma continua funcionando.

### 3. Aplicar migrations

```bash
# npm (principal)
npx prisma migrate dev

# yarn
yarn prisma migrate dev

# bun
bunx prisma migrate dev
```

### 4. Gerar o client do Prisma (e schemas Zod)

```bash
# npm (principal)
npx prisma generate

# yarn
yarn prisma generate

# bun
bunx prisma generate
```

### 5. Popular com os dados de exemplo do desafio

```bash
# npm (principal)
npx prisma db seed

# yarn
yarn prisma db seed

# bun
bunx prisma db seed
```

### 6. Subir a aplicação

```bash
# npm (principal)
npm run dev

# yarn
yarn dev

# bun
bun run dev
```

Abra no navegador: [http://localhost:3000](http://localhost:3000)

### Documentação da API (OpenAPI / Swagger)

- Spec JSON: [http://localhost:3000/api/openapi](http://localhost:3000/api/openapi)
- UI moderna (Scalar): [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- UI clássica (Swagger UI): [http://localhost:3000/swagger](http://localhost:3000/swagger)

A documentação interativa (`/api-docs`, `/swagger`) usa o spec gerado em runtime a partir dos schemas Zod (`GET /api/openapi`).

Opcional — gerar artefatos estáticos (não versionados; estão no `.gitignore`):

- `public/openapi.json`
- `src/types/openapi.d.ts`

```bash
# npm (principal)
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

1. **Banco** – model `Transaction` no Prisma (`IN` / `OUT`, valor, descrição).
2. **API** – CRUD em `/api/transaction` com validação Zod (valor > 0 e descrição obrigatória).
3. **Front** – dashboard com:
   - saldo final (entradas − saídas)
   - card do maior gasto (maior `OUT`)
   - form de cadastro
   - tabela com edição e exclusão em modal

O cálculo de saldo e do maior gasto roda a partir da lista de transações retornada pela API (mesma ideia do enunciado, só que com dados persistidos em vez de array fixo no código).
