import { NextResponse } from "next/server";
import { getOpenApiDocument } from "@/lib/openapi/document";

/**
 * Serve o spec OpenAPI 3.1 gerado em runtime a partir dos schemas Zod.
 * Consumido pelo Scalar/Swagger UI em `/api-docs` e por ferramentas externas.
 */
export function GET() {
	const document = getOpenApiDocument();

	return NextResponse.json(document, {
		headers: {
			"Cache-Control": "public, max-age=60",
			"Access-Control-Allow-Origin": "*",
		},
	});
}
