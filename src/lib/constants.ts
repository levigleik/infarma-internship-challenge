import type { Metadata } from "next";
import { DM_Sans, Fraunces, JetBrains_Mono } from "next/font/google";

export const SITE_CONFIG: Metadata = {
	title: "Infarma · Caixa",
	description: "Controle de entradas e saídas",
};

/** UI body */
export const SITE_FONT = DM_Sans({
	variable: "--font-sans",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
});

/** Display / hero numbers & titles */
export const SITE_FONT_DISPLAY = Fraunces({
	variable: "--font-display",
	subsets: ["latin"],
	weight: ["500", "600", "700"],
	style: ["normal", "italic"],
});

export const SITE_FONT_MONO = JetBrains_Mono({
	variable: "--font-mono",
	subsets: ["latin"],
	weight: ["400", "500", "600"],
});
