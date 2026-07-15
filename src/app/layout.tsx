import type { Metadata } from "next";
import "./globals.css";
import { Toast } from "next/dist/next-devtools/dev-overlay/components/toast";
import { Toaster } from "@/components/ui/sonner";
import { SITE_CONFIG, SITE_FONT } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = SITE_CONFIG;

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="pt"
			className={cn("h-full", "antialiased", SITE_FONT.className)}
		>
			<body className="min-h-full flex flex-col mx-auto max-w-285 p-6">
				<Toaster />
				{children}
			</body>
		</html>
	);
}
