import "dotenv/config";
import { z } from "zod";

/**
 * Schema central de variáveis de ambiente (Zod).
 *
 * - Valida e tipa `process.env`
 * - Aplica defaults quando o `.env` não foi copiado
 * - Fonte única para app, Prisma Client e `prisma.config.ts`
 */
export const envSchema = z.object({
	NODE_ENV: z
		.enum(["development", "test", "production"])
		.default("development"),

	/**
	 * URL do banco (SQLite local por padrão).
	 * Aceita string vazia / ausente e cai no fallback — evita quebrar
	 * `prisma migrate` se alguém esquecer `cp env.example .env`.
	 */
	DATABASE_URL: z.preprocess((value) => {
		if (typeof value !== "string") return "file:./dev.db";
		const trimmed = value.trim();
		return trimmed.length > 0 ? trimmed : "file:./dev.db";
	}, z
		.string()
		.min(1, "DATABASE_URL não pode ser vazia")
		.describe("Connection string do Prisma (SQLite: file:./dev.db)")),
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
			`Variáveis de ambiente inválidas:\n${details}\n\nCopie o exemplo e ajuste se necessário:\n  cp env.example .env`,
		);
	}

	return parsed.data;
}

/** Env validado e tipado — use este objeto em vez de `process.env`. */
export const env = loadEnv();
