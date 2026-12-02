"use client";

import {
	Container,
	CtaButton,
	GuaranteeBlock,
	OfferCard,
	PaperSection,
	SERIF,
} from "../ui";

/** Dobra 5 — Oferta e garantia */
export default function OfferSection({ checkoutUrl }: { checkoutUrl: string }) {
	return (
		<PaperSection id="oferta" labelledBy="oferta-titulo">
			<h2 id="oferta-titulo" className="sr-only">
				Ingresso O Ponto Cego
			</h2>
			<Container className="py-[72px] md:py-[100px]">
				<div className="mx-auto grid max-w-[1000px] items-center gap-[44px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-[64px]">
					<OfferCard
						checkoutUrl={checkoutUrl}
						ctaLabel={null}
						eyebrow="O Ponto Cego · 12/12 · 10h · Online e ao vivo"
						items={[
							"8 horas de diagnóstico ao vivo com Ramon Galimberti",
							"Apostila com 8 Ferramentas de Desbloqueio Financeiro",
							"Suporte durante o evento",
						]}
					/>

					<GuaranteeBlock>
						<p className="m-0">
							Se você não identificar pelo menos um ponto cego, devolvemos 100%
							do valor.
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
