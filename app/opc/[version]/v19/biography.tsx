
"use client";

const benefits = [
	{
		number: "1.",
		text: "O medo que mais te trava identificado.",
	},
	{
		number: "2.",
		text: "A raiz dele descoberta.",
	},
	{
		number: "3.",
		text: "Esse medo desmentido.",
	},
	{
		number: "4.",
		text: "Um plano prático para vencê-lo.",
	},
];

export default function Biography() {
	return (
		<section
			id="pre-queda"
			aria-labelledby="pre-queda-titulo"
			className="relative w-full overflow-hidden bg-[#F2EFE0] bg-[url('/v19/bg_segunda_dobra_mobile.png')] bg-[length:100%_100%] bg-top bg-no-repeat [--section-unit:0.2717391304vw] min-h-[calc(var(--section-unit)*1030)] md:[--section-unit:0.0595238095vw] md:min-h-[calc(var(--section-unit)*1481)] md:bg-[url('/v19/bg_segunda_dobra_desktop.png')] [font-family:Teramo,serif] text-[#090909]"
		>
			<div className="relative mx-auto w-full">
				<div className="mx-auto w-full pt-[calc(var(--section-unit)*78)] md:pt-[calc(var(--section-unit)*95)]">
					<h2
						id="pre-queda-titulo"
						className="m-0 text-center font-medium italic text-[length:calc(var(--section-unit)*22)] leading-[1.15] md:text-[length:calc(var(--section-unit)*46)]"
					>
						Você vai sair da aula com:
					</h2>

					<div className="mx-auto mt-[calc(var(--section-unit)*38)] grid w-[calc(var(--section-unit)*320)] grid-cols-2 gap-x-[calc(var(--section-unit)*18)] gap-y-[calc(var(--section-unit)*45)] md:mt-[calc(var(--section-unit)*65)] md:w-[calc(var(--section-unit)*930)] md:grid-cols-4 md:gap-x-[calc(var(--section-unit)*18)] md:gap-y-0">
						{benefits.map((benefit) => (
							<div
								key={benefit.number}
								className="flex flex-col items-center text-center md:items-start md:text-left"
							>
								<span className="font-medium italic text-[#C0964B] text-[length:calc(var(--section-unit)*48)] leading-none md:text-[length:calc(var(--section-unit)*86)]">
									{benefit.number}
								</span>

								<div className="mt-[calc(var(--section-unit)*8)] h-px w-full bg-[#BDB7A8] opacity-70 md:mt-[calc(var(--section-unit)*25)]" />

								<p className="mt-[calc(var(--section-unit)*15)] w-[calc(var(--section-unit)*138)] font-normal text-[length:calc(var(--section-unit)*17)] leading-[1.15] md:mt-[calc(var(--section-unit)*28)] md:w-[calc(var(--section-unit)*190)] md:text-[length:calc(var(--section-unit)*22)] md:leading-[1.2]">
									{benefit.text}
								</p>
							</div>
						))}
					</div>
				</div>

				<div className="absolute left-1/2 top-[calc(var(--section-unit)*664)] flex w-[calc(var(--section-unit)*340)] -translate-x-1/2 flex-col items-center text-center md:top-[calc(var(--section-unit)*1015)] md:w-[calc(var(--section-unit)*850)]">
					<h3 className="m-0 font-medium italic text-[length:calc(var(--section-unit)*24)] leading-[1.12] md:text-[length:calc(var(--section-unit)*48)] md:leading-[1.15]">
						Separe papel e caneta.
						<br />
						O seu protocolo começa agora.
					</h3>

					<p className="mt-[calc(var(--section-unit)*20)] w-[calc(var(--section-unit)*280)] font-normal text-[length:calc(var(--section-unit)*16)] leading-[1.25] md:mt-[calc(var(--section-unit)*28)] md:w-full md:text-[length:calc(var(--section-unit)*18)]">
						Preencha sua ficha gratuitamente e faça o Protocolo
						do Medo Guiado.
					</p>

					<a
						href="https://aliancadivergentead.typeform.com/to/YZrH7KwX?utm_source=xxxxx&utm_medium=xxxxx&utm_campaign=xxxxx&utm_term=xxxxx&utm_content=xxxxx"
						className="mt-[calc(var(--section-unit)*27)] flex h-[calc(var(--section-unit)*53)] w-[calc(var(--section-unit)*320)] items-center justify-center rounded-full bg-[#C0964B] px-[calc(var(--section-unit)*12)] text-center font-bold uppercase text-white text-[length:calc(var(--section-unit)*15)] leading-tight transition-[filter] duration-200 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C0964B] md:mt-[calc(var(--section-unit)*38)] md:h-[calc(var(--section-unit)*53)] md:w-[calc(var(--section-unit)*312)] md:text-[length:calc(var(--section-unit)*15)]"
					>
						QUERO FAZER MEU PROTOCOLO
					</a>
				</div>
			</div>
		</section>
	);
}
