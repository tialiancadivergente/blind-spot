
"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import type { LeadCaptureSubmitData } from "./config/lead-capture-form";

interface ContainerProps {
	titleRedLine: ReactNode | null;
	redLine: ReactNode | null;
	formName: string;
	onSubmit: (data: LeadCaptureSubmitData) => void | Promise<void>;
	submitError?: string | null;
}

export default function HeroSection({
	titleRedLine,
	redLine,
}: ContainerProps) {
	return (
		<section
			id="hero"
			aria-labelledby="hero-title"
			className="relative w-full overflow-hidden bg-[#F2EFE0] bg-[url('/v19/bg_primeira_dobra_mobile.png')] bg-[length:100%_100%] bg-top bg-no-repeat [--hero-unit:0.254452926vw] min-h-[calc(var(--hero-unit)*832)] md:[--hero-unit:min(0.052083333vw,1px)] md:min-h-[calc(var(--hero-unit)*977)] md:bg-[url('/v19/bg_primeira_dobra_desktop.png')] md:bg-cover"
		>
			<div className="relative mx-auto w-full md:max-w-[1920px]">
				<div className="absolute z-10 left-1/2 top-[calc(var(--hero-unit)*22)] -translate-x-1/2 md:left-[calc(var(--hero-unit)*370)] md:top-[calc(var(--hero-unit)*75)] md:translate-x-0">
					<Image
						src="/v19/bg_logo_mobile.png"
						alt="Aliança Divergente"
						width={44}
						height={40}
						priority
						className="block h-auto w-[calc(var(--hero-unit)*44)] object-contain md:hidden"
					/>

					<Image
						src="/v19/bg_logo_desktop.png"
						alt="Aliança Divergente"
						width={68}
						height={65}
						priority
						className="hidden h-auto w-[calc(var(--hero-unit)*68)] object-contain md:block"
					/>
				</div>

				<div className="relative z-10 mx-auto flex w-[calc(var(--hero-unit)*350)] flex-col items-center pt-[calc(var(--hero-unit)*78)] text-center text-[#090909] [font-family:Teramo,serif] md:ml-[calc(var(--hero-unit)*370)] md:mr-0 md:w-[calc(var(--hero-unit)*520)] md:items-start md:pt-[calc(var(--hero-unit)*233)] md:text-left">
					{titleRedLine}

					{redLine}

					<a
						href="https://aliancadivergentead.typeform.com/to/YZrH7KwX?utm_source=xxxxx&utm_medium=xxxxx&utm_campaign=xxxxx&utm_term=xxxxx&utm_content=xxxxx"
						className="mt-[calc(var(--hero-unit)*18)] flex h-[calc(var(--hero-unit)*56)] w-[calc(var(--hero-unit)*343)] items-center justify-center rounded-full bg-[#C0964B] px-[calc(var(--hero-unit)*12)] text-center font-bold uppercase text-white text-[length:calc(var(--hero-unit)*16)] leading-tight transition-[filter] duration-200 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C0964B] md:mt-[calc(var(--hero-unit)*37)] md:h-[calc(var(--hero-unit)*60)] md:w-[calc(var(--hero-unit)*358)] md:text-[length:calc(var(--hero-unit)*17)]"
					>
						QUERO FAZER O PROTOCOLO
					</a>
				</div>
			</div>
		</section>
	);
}
