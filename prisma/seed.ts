import { Prisma } from "@prisma/client/extension";
import { prisma } from "../src/lib/prisma";

const dataTransactions = [
	{ id: 1, tipo: "entrada", valor: 1500.0, descricao: "Projeto Freelance" },
	{ id: 2, tipo: "saida", valor: 200.0, descricao: "Conta de Energia" },
	{ id: 3, tipo: "saida", valor: 450.0, descricao: "Supermercado" },
	{ id: 4, tipo: "entrada", valor: 100.0, descricao: "Cashback" },
];

const parseTransactionType = (type: string) =>
	type === "entrada" ? "IN" : "OUT";

async function main() {
	console.log("🌱 Iniciando seed de produção...");

	console.log("-> Inserindo Dados...");
	for (const data of dataTransactions) {
		await prisma.transaction.upsert({
			where: { id: data.id },
			update: {
				type: parseTransactionType(data.tipo),
				amount: data.valor,
				description: data.descricao,
			},
			create: {
				type: parseTransactionType(data.tipo),
				amount: data.valor,
				description: data.descricao,
			},
		});
	}
	console.log("Seed de produção finalizado! 🌱");
}

main()
	.catch((e) => {
		console.error("Erro durante o seeding:", e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
