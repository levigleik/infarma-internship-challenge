import {
	deleteTransaction,
	getTransaction,
	updateTransaction,
} from "../transaction.controller";

export async function GET(
	request: Request,
	context: { params: Promise<{ id: string }> },
) {
	return getTransaction(request, context);
}

export async function PUT(
	request: Request,
	context: { params: Promise<{ id: string }> },
) {
	return updateTransaction(request, context);
}

export async function DELETE(
	request: Request,
	context: { params: Promise<{ id: string }> },
) {
	return deleteTransaction(request, context);
}
