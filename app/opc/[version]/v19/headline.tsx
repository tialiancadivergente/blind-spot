
import type { ReactNode } from "react";

interface IHeadline {
	id: number | string;
	isPicture: boolean;
	isLogo: boolean;
	title: ReactNode;
	text: ReactNode;
}

export const Headline: IHeadline[] = [
	{
		id: "h1",
		isPicture: false,
		isLogo: true,
		title: (
			<>
				<h1
					id="hero-title"
					className="
						m-0
						w-full
						[font-family:Teramo,serif]
						font-medium
						uppercase
						tracking-[-0.025em]
						text-[#090909]
						text-[length:calc(var(--hero-unit)*47)]
						leading-[calc(var(--hero-unit)*46)]
						md:text-[length:calc(var(--hero-unit)*80)]
						md:leading-[calc(var(--hero-unit)*76)]
					"
				>
					ACESSE O
					<br />
					PROTOCOLO
					<br />

					<span
						className="
							relative
							inline-block
							whitespace-nowrap
							font-medium
							italic
							text-[#8B1515]
						"
					>
						DO MEDO

						<svg
							aria-hidden="true"
							viewBox="0 0 420 90"
							preserveAspectRatio="none"
							className="
								pointer-events-none
								absolute
								-left-[5%]
								-top-[5%]
								h-[115%]
								w-[110%]
								overflow-visible
							"
						>
							<path
								d="M 16,23 C 76,-3 321,-4 395,26 C 453,52 366,80 220,82 C 87,85 -26,64 16,23 Z"
								fill="none"
								stroke="#8B1515"
								strokeWidth="2.5"
								strokeLinecap="round"
							/>

							<path
								d="M 38,85 C 125,90 256,84 338,76"
								fill="none"
								stroke="#8B1515"
								strokeWidth="1.8"
								strokeLinecap="round"
							/>
						</svg>
					</span>
				</h1>

				<p
					className="
						mt-[calc(var(--hero-unit)*24)]
						w-[calc(var(--hero-unit)*335)]
						[font-family:Teramo,serif]
						font-normal
						text-[#090909]
						text-[length:calc(var(--hero-unit)*17.5)]
						leading-[125%]
						tracking-normal
						md:mt-[calc(var(--hero-unit)*35)]
						md:w-[calc(var(--hero-unit)*470)]
						md:text-[length:calc(var(--hero-unit)*20)]
						md:leading-[125%]
					"
				>
					Rode, passo a passo, o mesmo protocolo que os
					aliados da Aliança Divergente usam para vencer
					o medo que segura os resultados. Em uma aula
					guiada, gratuita.
				</p>
			</>
		),
		text: null,
	},
];
