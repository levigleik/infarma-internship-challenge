import {
	createTransaction,
	listTransactions,
} from "./transaction.controller";

export async function GET() {
	return listTransactions();
}

export async function POST(request: Request) {
	return createTransaction(request);
}

