"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { queryClientConfig } from "@/lib/query-client";

export function Provider({ children }: { children: React.ReactNode }) {
	const [queryClient] = useState(() => new QueryClient(queryClientConfig));

	return (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	);
}
