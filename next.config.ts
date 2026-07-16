import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	// Pacotes nativos / driver Postgres — não bundlar no server
	serverExternalPackages: ["@prisma/client", "@prisma/adapter-pg", "pg"],
};

export default nextConfig;
