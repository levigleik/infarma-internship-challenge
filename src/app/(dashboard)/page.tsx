import { KpiCards } from "./components/kpi/kpi-cards";

export default function Home() {
	return (
		<main className="flex w-full flex-1 flex-col gap-8 py-8">
			<div>
				<h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
				<p className="text-sm text-muted-foreground">
					Resumo das suas movimentações financeiras
				</p>
			</div>

			<KpiCards />
		</main>
	);
}
