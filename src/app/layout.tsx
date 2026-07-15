import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG, SITE_FONT } from "@/lib/constants";

export const metadata: Metadata = SITE_CONFIG;

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pt" className={`${SITE_FONT.variable} h-full antialiased`}>
			<body className="min-h-full flex flex-col">{children}</body>
		</html>
	);
}
