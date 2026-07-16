import { DashboardContent } from "./components/dashboard-content";

export default function Home() {
	const today = new Date().toLocaleDateString("pt-BR", {
		weekday: "long",
		day: "2-digit",
		month: "long",
		year: "numeric",
	});

	return (
		<div className="relative flex min-h-full flex-1 flex-col overflow-x-hidden lg:h-full lg:min-h-0 lg:grid lg:grid-cols-[minmax(16rem,20rem)_minmax(0,1fr)] lg:overflow-hidden">
			<aside className="surface-night relative flex w-full flex-col justify-between overflow-hidden px-6 py-7 sm:px-8 sm:py-9 lg:h-full lg:w-full lg:shrink-0 lg:overflow-y-auto lg:px-7 lg:py-10">
				<div className="noise-overlay pointer-events-none absolute inset-0" />
				<div
					aria-hidden
					className="pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-[oklch(0.86_0.18_125/0.12)] blur-3xl"
				/>
				<div
					aria-hidden
					className="pointer-events-none absolute right-0 bottom-24 size-40 rounded-full bg-[oklch(0.55_0.12_280/0.18)] blur-3xl"
				/>

				<p
					aria-hidden
					className="font-display pointer-events-none absolute -right-6 bottom-28 rotate-[-90deg] text-[5.5rem] leading-none font-semibold tracking-tighter text-white/[0.06] select-none lg:bottom-40 lg:text-[7rem]"
				>
					CAIXA
				</p>

				<div className="relative z-10">
					<div className="flex items-center gap-3">
						<div className="flex size-11 items-center justify-center rounded-2xl bg-[var(--lime)] font-display text-sm font-bold tracking-tight text-[var(--night)] shadow-[0_0_0_4px_oklch(0.86_0.18_125/0.22)]">
							IF
						</div>
						<div>
							<p className="text-[15px] font-semibold tracking-tight text-on-dark">
								Infarma
							</p>
							<p className="text-[12px] font-medium text-on-dark-muted">
								Módulo financeiro
							</p>
						</div>
					</div>

					<div className="mt-10 lg:mt-14">
						<p className="text-[11px] font-bold tracking-[0.22em] text-[var(--lime)] uppercase">
							Painel operacional
						</p>
						<h1 className="font-display mt-3 text-[2.15rem] leading-[1.05] font-semibold tracking-tight text-on-dark sm:text-[2.4rem]">
							Controle de
							<br />
							<span className="italic text-on-dark-muted">caixa</span>
						</h1>
						<p className="mt-4 max-w-[17rem] text-[13px] leading-relaxed text-on-dark-muted">
							Registre entradas e saídas, acompanhe o saldo, filtre o histórico
							e visualize o fluxo em gráficos.
						</p>
					</div>

					<ul className="mt-8 hidden space-y-2.5 text-[13px] font-medium text-on-dark-muted lg:block">
						<li className="flex items-center gap-2">
							<span className="size-1.5 shrink-0 rounded-full bg-[var(--lime)]" />
							Indicadores e gráficos sincronizados
						</li>
						<li className="flex items-center gap-2">
							<span className="size-1.5 shrink-0 rounded-full bg-on-dark-muted" />
							Filtros por tipo, período e descrição
						</li>
						<li className="flex items-center gap-2">
							<span className="size-1.5 shrink-0 rounded-full bg-on-dark-muted" />
							Edição e exclusão de lançamentos
						</li>
					</ul>
				</div>

				<div className="relative z-10 mt-10 border-t border-white/20 pt-6 lg:mt-0">
					<p className="text-[10px] font-bold tracking-[0.18em] text-on-dark-muted uppercase">
						Data de referência
					</p>
					<p className="mt-1.5 text-[14px] font-semibold text-on-dark capitalize">
						{today}
					</p>
				</div>
			</aside>

			<div className="relative flex min-h-0 min-w-0 flex-1 flex-col lg:h-full lg:overflow-y-auto">
				<div className="overflow-hidden border-b border-border bg-paper lg:sticky lg:top-0 lg:z-20">
					<div className="marquee-track flex w-max gap-10 py-2.5 text-[11px] font-bold tracking-[0.12em] text-ink uppercase">
						{[0, 1].map((copy) => (
							<div key={copy} className="flex gap-10 px-4">
								<span>Saldo do período</span>
								<span aria-hidden className="text-muted-foreground">
									·
								</span>
								<span>Filtros ativos em todos os painéis</span>
								<span aria-hidden className="text-muted-foreground">
									·
								</span>
								<span>Fluxo diário e composição</span>
								<span aria-hidden className="text-muted-foreground">
									·
								</span>
								<span>Infarma financeiro</span>
								<span aria-hidden className="text-muted-foreground">
									·
								</span>
							</div>
						))}
					</div>
				</div>

				<main className="grid-dot relative flex-1 px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
					<section className="mb-8 max-w-2xl sm:mb-10">
						<p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
							Área de trabalho
						</p>
						<h2 className="font-display mt-2 text-[1.85rem] leading-[1.1] font-semibold tracking-tight text-ink sm:text-[2.35rem]">
							Entradas, saídas e<span className="text-primary"> análise</span>{" "}
							do caixa
						</h2>
						<p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
							Use os filtros para focar um período ou tipo de lançamento. Os
							indicadores e gráficos acompanham a mesma seleção.
						</p>
					</section>

					<DashboardContent />

					<footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[oklch(0.2_0.03_250/0.12)] pt-6 pb-2">
						<p className="text-[12px] text-muted-foreground">
							Infarma Sistemas · módulo financeiro
						</p>
						<p className="font-mono-num text-[11px] tracking-wider text-muted-foreground">
							v0.1.1
						</p>
					</footer>
				</main>
			</div>
		</div>
	);
}
