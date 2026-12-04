"use client";

import {
	Container,
	CtaButton,
	Eyebrow,
	GuaranteeBlock,
	NumberedList,
	OfferCard,
	PaperSection,
	SERIF,
} from "../ui";

/** Dobra 5 — O dia e a oferta */
export default function DayOfferSection({ checkoutUrl }: { checkoutUrl: string }) {
	return (
		<PaperSection id="o-dia-e-a-oferta" labelledBy="o-dia-titulo">
			<Container className="py-[72px] md:py-[100px]">
				<Eyebrow className="text-[#07242C]/75">
					Sábado, 12/12, às 10h · Online e ao vivo
				</Eyebrow>

				<h2
					id="o-dia-titulo"
					className={`${SERIF} m-0 mt-[12px] text-[30px] font-bold uppercase leading-[1.15] md:text-[36px]`}
				>
					Em um dia, você vai:
				</h2>

				<div className="mt-[30px]">
					<NumberedList
						tone="paper"
						items={[
							"Descobrir qual relação está decidindo até onde o seu dinheiro pode ir",
							"Entender por que o problema sempre aparece quando você está prestes a crescer",
							"Sair com um plano para começar na segunda-feira, sem cortar ninguém da sua vida",
						]}
					/>
				</div>

				<div className="mx-auto mt-[64px] grid max-w-[1000px] items-center gap-[44px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-[64px]">
					<OfferCard
						checkoutUrl={checkoutUrl}
						ctaLabel={null}
						items={[
							"8 horas de diagnóstico ao vivo com Ramon Galimberti",
							"Apostila com 8 Ferramentas de Desbloqueio Financeiro",
							"Suporte durante o evento",
						]}
					>
						<p
							className={`${SERIF} mt-[26px] text-[20px] italic leading-[1.3] text-[#E5E1D1] md:text-[22px]`}
						>
							R$ 27,00 é menos do que custou a última emergência que você pagou por
							alguém.
						</p>
					</OfferCard>

					<GuaranteeBlock>
						<p className="m-0">
							Se, ao final do dia, você não identificar pelo menos um ponto
							cego, devolvemos 100% do valor.
						</p>
						<p
							className={`${SERIF} mt-[14px] text-[24px] font-bold italic leading-[1.2]`}
						>
							O risco é meu.
						</p>
					</GuaranteeBlock>
				</div>

				<div className="mx-auto mt-[44px] flex max-w-[1000px] justify-center">
					<CtaButton href={checkoutUrl} className="max-w-[560px]">
						Quero meu ingresso com 95% de desconto
					</CtaButton>
				</div>
			</Container>
		</PaperSection>
	);
}
