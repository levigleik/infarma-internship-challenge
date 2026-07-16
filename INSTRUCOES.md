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

# 2. variáveis de ambiente: renomear o exemplo para .env
cp env.example .env
# (ou: mv env.example .env)

# 3. aplicar migrations e gerar o client do Prisma
bunx prisma migrate dev

# 4. (opcional) popular com os dados de exemplo do desafio
bunx prisma db seed

# 5. subir a aplicação
bun run dev
```

Abra no navegador: [http://localhost:3000](http://localhost:3000)

### Documentação da API (OpenAPI / Swagger)

- Spec JSON: [http://localhost:3000/api/openapi](http://localhost:3000/api/openapi)
- UI moderna (Scalar): [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- UI clássica (Swagger UI): [http://localhost:3000/swagger](http://localhost:3000/swagger)

A documentação é gerada a partir dos schemas Zod (Prisma Zod Generator + validação de domínio). Para regenerar o arquivo estático e os tipos TS:

```bash
bun run openapi:generate
```

Se não usar Bun:

```bash
npm install
cp env.example .env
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
