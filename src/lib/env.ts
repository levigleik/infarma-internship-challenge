import "dotenv/config";
import { z } from "zod";

/** Postgres local padrão (docker compose service `db`). */
export const DEFAULT_DATABASE_URL =
	"postgresql://infarma:infarma@localhost:5432/infarma?schema=public";

/**
 * Schema central de variáveis de ambiente (Zod).
 *
 * - Valida e tipa `process.env`
 * - Fonte única para app, Prisma Client e `prisma.config.ts`
 * - Na Vercel: defina `DATABASE_URL` (Neon / Vercel Postgres / Supabase)
 */
export const envSchema = z.object({
	NODE_ENV: z
		.enum(["development", "test", "production"])
		.default("development"),

	/**
	 * Connection string PostgreSQL.
	 * Aceita string vazia/ausente e usa o default local (Docker Compose).
	 */
	DATABASE_URL: z.preprocess(
		(value) => {
			if (typeof value !== "string") return DEFAULT_DATABASE_URL;
			const trimmed = value.trim();
			return trimmed.length > 0 ? trimmed : DEFAULT_DATABASE_URL;
		},
		z
			.string()
			.min(1, "DATABASE_URL não pode ser vazia")
			.refine(
				(url) =>
					url.startsWith("postgresql://") || url.startsWith("postgres://"),
				"DATABASE_URL deve ser uma connection string PostgreSQL (postgresql://...)",
			)
			.describe("Connection string PostgreSQL do Prisma"),
	),
});

export type Env = z.infer<typeof envSchema>;

function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
	const parsed = envSchema.safeParse(source);

	if (!parsed.success) {
		const details = parsed.error.issues
			.map(
				(issue) => `  • ${issue.path.join(".") || "(root)"}: ${issue.message}`,
			)
			.join("\n");

		throw new Error(
			`Variáveis de ambiente inválidas:\n${details}\n\nCopie o exemplo e ajuste:\n  cp env.example .env\n\nLocal (Docker Postgres): ${DEFAULT_DATABASE_URL}\nVercel: use a URL do provedor (Neon/Vercel Postgres/Supabase).`,
		);
	}

	return parsed.data;
}

/** Env validado e tipado — use este objeto em vez de `process.env`. */
export const env = loadEnv();
