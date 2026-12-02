"use client";

export default function Biography() {
	return (
		<section
			id="pre-queda"
			aria-labelledby="pre-queda-titulo"
			className="relative w-full overflow-hidden bg-[#ECE6D8] bg-[url('/v18/bg_mobile_biog.png')] bg-cover bg-top bg-no-repeat min-h-[704px] md:min-h-[1477px] md:bg-[url('/v18/bg_desktop_biog.png')]"
		>
			<div className="relative mx-auto flex h-full w-full max-w-[1280px] justify-center px-6 py-[54px] md:block md:px-0 md:py-0">
				<div className="w-full max-w-[350px] text-center text-[#4B3617] md:absolute md:left-1/2 md:top-[112px] md:w-[690px] md:max-w-none md:-translate-x-1/2">
					<h2
						id="pre-queda-titulo"
						className="m-0 [font-family:'Teramo',serif] text-[23px] font-medium uppercase leading-[1.05] tracking-normal md:text-[63px] md:leading-[0.98]"
					>
						Sua próxima queda
						<br />
						está{" "}
						<span className="font-bold italic text-[#0A7B8C] md:text-[#4B3617]">
							chegando...
						</span>
					</h2>

					<p className="mx-auto mt-[18px] max-w-[320px] [font-family:'Teramo',serif] text-[15px] font-bold leading-[1.22] tracking-[-0.02em] md:mt-[30px] md:max-w-[620px] md:text-[28px]">
						Pode ser no mês que vem, na próxima quinta-feira ou, quem
						sabe, hoje mesmo.
					</p>

					<p className="mx-auto mt-[14px] max-w-[320px] [font-family:'Teramo',serif] text-[13.5px] font-normal leading-[1.32] tracking-[-0.02em] md:mt-[24px] md:max-w-[625px] md:text-[25px]">
						E talvez ela já esteja se desenhando sem que você perceba,
						principalmente se você estiver tentando fazer algo diferente
						na sua vida.
					</p>

					<p className="mx-auto mt-[14px] max-w-[320px] [font-family:'Teramo',serif] text-[12.5px] font-normal leading-[1.32] tracking-[-0.02em] md:mt-[28px] md:max-w-[640px] md:text-[21px]">
						Você já reparou que, sempre que está prestes a conquistar
						algo importante, surge uma sequência de acontecimentos que
						faz você recuar, desistir ou perder o que estava
						construindo?
					</p>

					<h3 className="mx-auto mt-[28px] max-w-[330px] [font-family:'Teramo',serif] text-[22px] font-medium uppercase leading-[1.02] tracking-normal md:mt-[92px] md:max-w-[760px] md:text-[55px] md:leading-[0.98]">
						Aqui na Aliança
						<br />
						Divergente, chamamos
						<br />
						isso de{" "}
						<span className="font-bold italic text-[#0A7B8C]">
							Pré-Queda.
						</span>
					</h3>

					<p className="mx-auto mt-[16px] max-w-[335px] [font-family:'Teramo',serif] text-[12.8px] font-normal leading-[1.34] tracking-[-0.02em] md:mt-[30px] md:max-w-[690px] md:text-[24px]">
						Na{" "}
						<span className="font-bold">
							Sessão de Diagnóstico Guiada
						</span>
						, você terá uma análise individual e gratuita com alguém do
						nosso time para identificar suas possíveis{" "}
						<span className="font-bold italic">Pré-Quedas</span> e
						aprender a reconhecê-las antes que se repitam.
					</p>

					<a
						href="https://aliancadivergentead.typeform.com/to/kMUFLWZ8?utm_source=xxxxx&utm_medium=xxxxx&utm_campaign=xxxxx&utm_term=xxxxx&utm_content=xxxxx&typeform-source=planner.cloud.microsoft"
						className="mx-auto mt-[28px] flex h-[56px] w-full max-w-[350px] items-center justify-center rounded-full border-x-2 border-[#00BC71] px-3 text-center [font-family:'Bricolage_Grotesque',sans-serif] text-[16px] font-bold uppercase leading-tight text-white transition-all duration-200 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006D41] md:mt-[34px] md:h-[84.87px] md:max-w-[530.43px] md:border-x-[3.03px] md:px-[18px] md:text-[24px]"
						style={{
							background:
								"radial-gradient(100.26% 100% at 50% 0%, #00BC71 0%, rgba(12, 112, 72, 0) 100%), linear-gradient(0deg, #006D41, #006D41)",
						}}
					>
						QUERO MEU DIAGNÓSTICO
					</a>

					<p className="mx-auto mt-[16px] max-w-[320px] [font-family:'Teramo',serif] text-[10.6px] font-normal leading-[1.35] tracking-normal text-[#4B3617] md:mt-[22px] md:max-w-[520px] md:text-[17.57px]">
						Atendimento gratuito, sujeito à análise e aprovação da
						ficha.
					</p>
				</div>
			</div>
		</section>
	);
}