"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { queryClientConfig } from "@/lib/query-client";

export function Provider({ children }: { children: React.ReactNode }) {
	const [queryClient] = useState(() => new QueryClient(queryClientConfig));

	return (
		<QueryClientProvider client={queryClient}>
			<div className="flex min-h-full flex-1 flex-col lg:h-full lg:min-h-0">
				{children}
			</div>
		</QueryClientProvider>
	);
}
