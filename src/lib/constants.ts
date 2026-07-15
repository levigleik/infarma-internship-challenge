import type { Metadata } from "next";
import { Roboto } from "next/font/google";

export const SITE_CONFIG: Metadata = {
	title: "Infarma Sistemas",
	description: "Gestão Financeira",
};
export const SITE_FONT = Roboto({
	variable: "--font-roboto",
	subsets: ["latin"],
});
