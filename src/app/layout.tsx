import type { Metadata } from "next";
import "./globals.css";
import { Provider } from "@/app/providers";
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
			<body className="mx-auto flex min-h-full w-full max-w-6xl flex-col px-4 py-4 sm:px-6 sm:py-6">
				<Provider>
					<Toaster />
					{children}
				</Provider>
			</body>
		</html>
	);
}
