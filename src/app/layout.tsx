import type { Metadata } from "next";
import "./globals.css";
import { Provider } from "@/app/providers";
import { Toaster } from "@/components/ui/sonner";
import {
	SITE_CONFIG,
	SITE_FONT,
	SITE_FONT_DISPLAY,
	SITE_FONT_MONO,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = SITE_CONFIG;

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="pt-BR"
			className={cn(
				"h-full",
				SITE_FONT.variable,
				SITE_FONT_DISPLAY.variable,
				SITE_FONT_MONO.variable,
				SITE_FONT.className,
			)}
		>
			<body className="flex min-h-full flex-col overflow-x-hidden lg:h-full lg:min-h-0 lg:overflow-hidden">
				<Provider>
					<Toaster position="top-center" richColors closeButton />
					{children}
				</Provider>
			</body>
		</html>
	);
}
