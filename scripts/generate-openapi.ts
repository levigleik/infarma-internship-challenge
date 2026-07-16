/**
 * Gera `public/openapi.json` e tipos TypeScript em `src/types/openapi.d.ts`.
 *
 * Uso:
 *   bun run openapi:generate
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getOpenApiDocument } from "../src/lib/openapi/document";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outJson = resolve(root, "public/openapi.json");

const document = getOpenApiDocument();

mkdirSync(dirname(outJson), { recursive: true });
writeFileSync(outJson, `${JSON.stringify(document, null, 2)}\n`, "utf8");

console.log(`✓ OpenAPI written to ${outJson}`);
console.log(
	"  Next: bunx openapi-typescript public/openapi.json -o src/types/openapi.d.ts",
);
