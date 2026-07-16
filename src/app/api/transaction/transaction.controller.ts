import { NextResponse } from "next/server";
import { z } from "zod";
import {
	createTransactionSchema,
	updateTransactionSchema,
} from "./transaction.schema";
import { transactionService } from "./transaction.service";

function isNotFoundError(error: unknown): boolean {
	return error instanceof Error && error.message.includes("not found");
}

export async function createTransaction(request: Request) {
	try {
		const body = await request.json();
		const parsed = createTransactionSchema.safeParse(body);

		if (!parsed.success) {
			return NextResponse.json(
				{ error: "Validation failed", details: z.treeifyError(parsed.error) },
				{ status: 400 },
			);
		}

		// create via prisma.$transaction (service)
		const transaction = await transactionService.create({
			data: parsed.data,
		});

		return NextResponse.json(transaction, { status: 201 });
	} catch (error) {
		console.error("createTransaction error:", error);
		return NextResponse.json(
			{ error: "Failed to create transaction" },
			{ status: 500 },
		);
	}
}

export async function listTransactions() {
	try {
		const transactions = await transactionService.find({
			orderBy: { createdAt: "desc" },
		});

		return NextResponse.json(transactions);
	} catch (error) {
		console.error("listTransactions error:", error);
		return NextResponse.json(
			{ error: "Failed to list transactions" },
			{ status: 500 },
		);
	}
}

export async function getTransaction(
	_request: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		const transactionId = Number(id);

		if (Number.isNaN(transactionId)) {
			return NextResponse.json({ error: "Invalid id" }, { status: 400 });
		}

		const transaction = await transactionService.findOne({
			where: { id: transactionId },
		});

		if (!transaction) {
			return NextResponse.json(
				{ error: "Transaction not found" },
				{ status: 404 },
			);
		}

		return NextResponse.json(transaction);
	} catch (error) {
		console.error("getTransaction error:", error);
		return NextResponse.json(
			{ error: "Failed to get transaction" },
			{ status: 500 },
		);
	}
}

export async function updateTransaction(
	request: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		const transactionId = Number(id);

		if (Number.isNaN(transactionId)) {
			return NextResponse.json({ error: "Invalid id" }, { status: 400 });
		}

		const body = await request.json();
		const parsed = updateTransactionSchema.safeParse(body);

		if (!parsed.success) {
			return NextResponse.json(
				{ error: "Validation failed", details: parsed.error.flatten() },
				{ status: 400 },
			);
		}

		// find + update atômicos em prisma.$transaction
		const transaction = await transactionService.update({
			where: { id: transactionId },
			data: parsed.data,
		});

		return NextResponse.json(transaction);
	} catch (error) {
		if (isNotFoundError(error)) {
			return NextResponse.json(
				{ error: "Transaction not found" },
				{ status: 404 },
			);
		}

		console.error("updateTransaction error:", error);
		return NextResponse.json(
			{ error: "Failed to update transaction" },
			{ status: 500 },
		);
	}
}

export async function deleteTransaction(
	_request: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { id } = await params;
		const transactionId = Number(id);

		if (Number.isNaN(transactionId)) {
			return NextResponse.json({ error: "Invalid id" }, { status: 400 });
		}

		// find + delete atômicos em prisma.$transaction
		const transaction = await transactionService.deleteOne({
			where: { id: transactionId },
		});

		return NextResponse.json(transaction);
	} catch (error) {
		if (isNotFoundError(error)) {
			return NextResponse.json(
				{ error: "Transaction not found" },
				{ status: 404 },
			);
		}

		console.error("deleteTransaction error:", error);
		return NextResponse.json(
			{ error: "Failed to delete transaction" },
			{ status: 500 },
		);
	}
}
