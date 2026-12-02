"use client";

const diagnosisLink =
	"https://aliancadivergentead.typeform.com/to/kMUFLWZ8?utm_source=xxxxx&utm_medium=xxxxx&utm_campaign=xxxxx&utm_term=xxxxx&utm_content=xxxxx&typeform-source=planner.cloud.microsoft";

const steps = [
	{
		number: "01",
		title: "Primeiro, sua ficha de interesse.",
		description:
			"Você preencherá uma ficha que será analisada pelo nosso time. Se aprovada, entraremos em contato.",
		position: "xl:col-start-1 xl:row-start-1",
	},
	{
		number: "02",
		title: "Depois, seu Sonho Grande.",
		description:
			"Conheceremos o que você deseja conquistar e quais resultados ainda não conseguiu alcançar.",
		position: "xl:col-start-1 xl:row-start-2",
	},
	{
		number: "03",
		title: "Em seguida, suas Pré-Quedas.",
		description:
			"Investigaremos o que acontece quando você está perto de conquistar algo, mas acaba recuando.",
		position: "xl:col-start-1 xl:row-start-3",
	},
	{
		number: "04",
		title: "Seus Padrões e limites.",
		description:
			"Identificaremos o que se repete na sua vida, quando você trava e quais são seus limites de chão e teto.",
		position: "xl:col-start-2 xl:row-start-1",
	},
	{
		number: "05",
		title: "Por fim, seus protocolos.",
		description:
			"Você poderá compreender onde está sua falta de Permissão e quais protocolos podem ajudar a destravar seus resultados.",
		position: "xl:col-start-2 xl:row-start-2",
	},
];

function DiagnosisButton() {
	return (
		<a
			href={diagnosisLink}
			className="
				flex
				h-[56px]
				w-full
				max-w-[350px]
				items-center
				justify-center
				rounded-full
				border-x-2
				border-[#00BC71]
				px-3
				text-center
				font-sans
				text-[16px]
				font-bold
				uppercase
				leading-tight
				text-white
				transition-[filter]
				duration-200
				hover:brightness-110
				focus-visible:outline
				focus-visible:outline-2
				focus-visible:outline-offset-4
				focus-visible:outline-[#00BC71]
				xl:h-[calc(var(--third-unit)*68)]
				xl:max-w-[calc(var(--third-unit)*425)]
				xl:border-x-[3.03px]
				xl:text-[length:calc(var(--third-unit)*19)]
			"
			style={{
				background:
					"radial-gradient(100.26% 100% at 50% 0%, #00BC71 0%, rgba(12, 112, 72, 0) 100%), linear-gradient(0deg, #006D41, #006D41)",
			}}
		>
			QUERO MEU DIAGNÓSTICO
		</a>
	);
}

export default function ThirdSection() {
	return (
		<section
			id="third-section"
			aria-labelledby="third-section-title"
			className="
				relative
				w-full
				overflow-hidden
				bg-[#F3E5CB]
				[font-family:'Teramo',serif]
				xl:[--third-unit:0.052083333vw]
				xl:min-h-[calc(var(--third-unit)*1567)]
				xl:bg-[url('/v18/bg_desktop_third.png')]
				xl:bg-[length:100%_100%]
				xl:bg-top
				xl:bg-no-repeat
			"
		>
			<div
				className="
					relative
					mx-auto
					w-full
					px-6
					pb-10
					pt-12
					text-[#3D2C0C]
					xl:min-h-[calc(var(--third-unit)*793)]
					xl:px-0
					xl:pb-[calc(var(--third-unit)*60)]
					xl:pt-[calc(var(--third-unit)*52)]
				"
			>
				<div className="mx-auto w-full max-w-[420px] xl:max-w-[calc(var(--third-unit)*925)]">
					<h2
						id="third-section-title"
						className="
							m-0
							max-w-[350px]
							text-left
							text-[36px]
							font-bold
							uppercase
							leading-[1.06]
							tracking-[-0.02em]
							xl:max-w-none
							xl:text-[length:calc(var(--third-unit)*54)]
							xl:leading-[1.02]
						"
					>
						Veja como funciona a Sessão de{" "}
						<span className="italic">Diagnóstico</span> Guiada:
					</h2>

					<div className="relative mt-8 xl:mt-[calc(var(--third-unit)*40)]">
						<ol
							className="
								relative
								m-0
								grid
								list-none
								gap-5
								p-0
								before:absolute
								before:bottom-8
								before:left-[16px]
								before:top-4
								before:w-px
								before:bg-[#C9AB77]
								xl:grid-cols-2
								xl:gap-x-[calc(var(--third-unit)*95)]
								xl:gap-y-[calc(var(--third-unit)*22)]
								xl:before:hidden
							"
						>
							{steps.map((step) => (
								<li
									key={step.number}
									className={`
										relative
										grid
										grid-cols-[34px_minmax(0,1fr)]
										items-start
										gap-3
										xl:flex
										xl:flex-col
										xl:gap-[calc(var(--third-unit)*7)]
										${step.position}
									`}
								>
									<span
										aria-hidden="true"
										className="
											relative
											z-10
											flex
											h-[34px]
											w-[34px]
											items-center
											justify-center
											rounded-full
											border
											border-[#C9AB77]
											bg-[#F3E5CB]
											text-[15px]
											font-bold
											xl:h-auto
											xl:w-auto
											xl:justify-start
											xl:rounded-none
											xl:border-none
											xl:bg-transparent
											xl:text-[length:calc(var(--third-unit)*24)]
											xl:font-normal
										"
									>
										{step.number}
										<span className="hidden xl:inline">.</span>
									</span>

									<div
										className="
											w-full
											rounded-xl
											border
											border-[#C9AB77]/40
											bg-white/20
											p-4
											xl:rounded-none
											xl:border-none
											xl:bg-transparent
											xl:p-0
										"
									>
										<h3
											className="
												m-0
												text-[18px]
												font-bold
												uppercase
												leading-[1.12]
												xl:text-[length:calc(var(--third-unit)*24)]
											"
										>
											{step.title}
										</h3>

										<p
											className="
												mb-0
												mt-2
												text-[15px]
												font-normal
												leading-[1.35]
												xl:mt-[calc(var(--third-unit)*8)]
												xl:text-[length:calc(var(--third-unit)*19)]
												xl:leading-[1.25]
											"
										>
											{step.description}
										</p>
									</div>
								</li>
							))}
						</ol>

						<div
							className="
								relative
								mt-8
								flex
								w-full
								flex-col
								items-center
								gap-4
								xl:absolute
								xl:bottom-0
								xl:right-0
								xl:mt-0
								xl:w-[calc(var(--third-unit)*415)]
								xl:items-start
								xl:gap-[calc(var(--third-unit)*18)]
							"
						>
							<p
								className="
									m-0
									text-center
									text-[16px]
									leading-[1.3]
									xl:text-left
									xl:text-[length:calc(var(--third-unit)*19)]
									xl:leading-[1.25]
								"
							>
								<strong className="font-bold">
									Agora é com você!
								</strong>{" "}
								Preencha a ficha de interesse e aguarde o contato
								do nosso time.
							</p>

							<div className="flex w-full justify-center xl:!hidden">
								<DiagnosisButton />
							</div>
						</div>
					</div>
				</div>
			</div>

			<section
				id="diagnostico-final"
				aria-labelledby="diagnostico-final-titulo"
				className="
					relative
					w-full
					bg-[#003E46]
					px-6
					pb-12
					pt-10
					text-[#F4E8CE]
					xl:min-h-[calc(var(--third-unit)*774)]
					xl:bg-transparent
					xl:px-0
					xl:pb-[calc(var(--third-unit)*70)]
					xl:pt-[calc(var(--third-unit)*130)]
				"
			>
				<div
					className="
						relative
						mx-auto
						flex
						w-full
						max-w-[380px]
						flex-col
						items-center
						text-center
						xl:ml-[calc(var(--third-unit)*443)]
						xl:mr-0
						xl:max-w-[calc(var(--third-unit)*465)]
						xl:items-start
						xl:text-left
					"
				>
					<h2
						id="diagnostico-final-titulo"
						className="
							m-0
							text-[29px]
							font-medium
							uppercase
							leading-[1.06]
							tracking-[-0.02em]
							xl:text-[length:calc(var(--third-unit)*35)]
							xl:leading-[1.02]
						"
					>
						<strong className="font-bold">
							Quantas quedas você ainda vai precisar viver
						</strong>{" "}
						para começar a reconhecer seus Padrões?
					</h2>

					<p
						className="
							mb-0
							mt-5
							text-[20px]
							font-normal
							leading-[1.3]
							xl:mt-[calc(var(--third-unit)*30)]
							xl:text-[length:calc(var(--third-unit)*28)]
						"
					>
						Sua próxima conquista não precisa terminar como as
						anteriores.
					</p>

					<p
						className="
							mb-0
							mt-5
							text-[15px]
							font-normal
							leading-[1.4]
							xl:mt-[calc(var(--third-unit)*26)]
							xl:text-[length:calc(var(--third-unit)*19)]
							xl:leading-[1.3]
						"
					>
						Preencha sua ficha de interesse e dê o primeiro passo
						para investigar o que pode estar limitando seus
						resultados.{" "}
						<strong className="font-bold italic">
							Se sua ficha for aprovada, nosso time entrará em
							contato para agendar sua Sessão de Diagnóstico Guiada.
						</strong>
					</p>

					<div
						className="
							mt-6
							flex
							w-full
							justify-center
							xl:mt-[calc(var(--third-unit)*26)]
							xl:justify-start
						"
					>
						<DiagnosisButton />
					</div>

					<p
						className="
							mb-0
							mt-4
							max-w-[330px]
							text-[11px]
							font-normal
							leading-[1.35]
							xl:mt-[calc(var(--third-unit)*24)]
							xl:max-w-none
							xl:text-[length:calc(var(--third-unit)*14)]
						"
					>
						Atendimento individual e gratuito, sujeito à análise
						e aprovação da ficha.
					</p>
				</div>
			</section>
		</section>
	);
}