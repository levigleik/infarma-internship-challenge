/**
 * Gera `public/openapi.json` a partir dos schemas Zod.
 *
 * Uso:
 *   npm run openapi:generate
 *   yarn openapi:generate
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
	"  Next: npx openapi-typescript public/openapi.json -o src/types/openapi.d.ts",
);
