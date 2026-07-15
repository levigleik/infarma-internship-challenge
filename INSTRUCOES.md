# Instruções da solução

## Linguagem

**TypeScript** (com **Next.js** no front e nas rotas de API).

Banco: **SQLite** via **Prisma**.

---

## Como rodar

Requisitos: **Node.js 20+** e **Bun** (ou npm/pnpm, se preferir).

Na raiz do projeto:

```bash
# 1. instalar dependências
bun install

# 2. garantir a URL do banco (já existe um .env de exemplo no repo)
# DATABASE_URL="file:./dev.db"

# 3. aplicar migrations e gerar o client do Prisma
bunx prisma migrate dev

# 4. (opcional) popular com os dados de exemplo do desafio
bunx prisma db seed

# 5. subir a aplicação
bun run dev
```

Abra no navegador: [http://localhost:3000](http://localhost:3000)

Se não usar Bun:

```bash
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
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

## Como estruturei (opcional)

Separei em camadas simples:

1. **Banco** – model `Transaction` no Prisma (`IN` / `OUT`, valor, descrição).
2. **API** – CRUD em `/api/transaction` com validação Zod (valor > 0 e descrição obrigatória).
3. **Front** – dashboard com:
   - saldo final (entradas − saídas)
   - card do maior gasto (maior `OUT`)
   - form de cadastro
   - tabela com edição e exclusão em modal

O cálculo de saldo e do maior gasto roda a partir da lista de transações retornada pela API (mesma ideia do enunciado, só que com dados persistidos em vez de array fixo no código).
