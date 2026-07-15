interface PrismaDelegate {
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	findUnique: (args: any) => Promise<any | null>;
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	findMany: (args: any) => Promise<any[]>;
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	create: (args: any) => Promise<any>;
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	update: (args: any) => Promise<any>;
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	delete: (args: any) => Promise<any>;
}

/**
 * Cria um serviço CRUD para um modelo Prisma.
 * @param modelName - Nome do modelo (apenas para mensagens de erro).
 * @param prismaDelegate - Delegate do Prisma (ex: prisma.user).
 */
export function createService<
	T extends { id: number | string },
	D extends PrismaDelegate,
>(modelName: string, prismaDelegate: D) {
	type FindUniqueArgs = Parameters<D["findUnique"]>[0];
	type FindManyArgs = Parameters<D["findMany"]>[0];
	type CreateArgs = Parameters<D["create"]>[0];
	type UpdateArgs = Parameters<D["update"]>[0];
	type DeleteArgs = Parameters<D["delete"]>[0];

	const findOne = async (args: FindUniqueArgs): Promise<T | null> => {
		return prismaDelegate.findUnique(args);
	};

	const find = async (args: FindManyArgs): Promise<T[]> => {
		return prismaDelegate.findMany(args);
	};

	const create = async (args: CreateArgs): Promise<T> => {
		return prismaDelegate.create(args);
	};

	const update = async (args: UpdateArgs): Promise<T> => {
		return prismaDelegate.update(args);
	};

	const deleteOne = async (args: DeleteArgs): Promise<T> => {
		const item = await prismaDelegate.findUnique(args);

		if (!item) {
			throw new Error(`${modelName} not found.`);
		}

		await prismaDelegate.delete(args);

		return item;
	};

	return {
		findOne,
		find,
		create,
		update,
		deleteOne,
	};
}
