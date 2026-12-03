"use client";

import React from "react";
import {
	LeadCaptureForm,
	LeadCaptureSubmitData,
} from "./config/lead-capture-form";

interface ContainerProps {
	titleRedLine: React.ReactNode | null;
	redLine: React.ReactNode | null;
	formName: string;
	onSubmit: (data: LeadCaptureSubmitData) => void | Promise<void>;
	submitError?: string | null;
}

export default function HeroSection({
	formName,
	onSubmit,
	submitError,
}: ContainerProps) {
	return (
		<section
			id="hero"
			aria-labelledby="hero-title"
			className="
				relative
				w-full
				overflow-hidden
				bg-[#D9CDB8]
				bg-[url('/v18/bg_mobile_hero.png')]
				bg-cover
				bg-top
				bg-no-repeat
				[--hero-unit:0.208333333vw]
				min-h-[calc(var(--hero-unit)*828)]
				md:[--hero-unit:min(0.052083333vw,1px)]
				md:min-h-[calc(var(--hero-unit)*969)]
				md:bg-[url('/v18/bg_desktop_hero.png')]
			"
		>
			<div className="relative mx-auto w-full md:max-w-[1920px]">
				<div
					className="
						relative
						z-10
						ml-[calc(var(--hero-unit)*64)]
						w-[calc(var(--hero-unit)*353.07)]
						pt-[calc(var(--hero-unit)*302.71)]
						pb-[calc(var(--hero-unit)*80)]
						text-left
						text-[#3D2C0C]
						[font-family:Teramo,serif]
						md:ml-[calc(var(--hero-unit)*350)]
						md:w-[calc(var(--hero-unit)*550.69)]
						md:pt-[calc(var(--hero-unit)*80.26)]
						md:pb-[calc(var(--hero-unit)*120)]
						md:text-[#07242C]
					"
				>
					<h1
						id="hero-title"
						className="
							w-full
							font-medium
							uppercase
							tracking-normal
							text-[length:calc(var(--hero-unit)*46.74)]
							leading-[calc(var(--hero-unit)*48.07)]
							md:w-[calc(var(--hero-unit)*500)]
							md:text-[length:calc(var(--hero-unit)*66.4)]
							md:leading-[calc(var(--hero-unit)*68.3)]
						"
					>
						Sessão de
						<br />
						<strong className="font-bold italic">
							Diagnóstico
						</strong>
						<br />
						Guiada!
					</h1>

					<p
						className="
							mt-[calc(var(--hero-unit)*12.48)]
							w-[calc(var(--hero-unit)*350)]
							font-normal
							text-[length:calc(var(--hero-unit)*21.01)]
							leading-[122%]
							tracking-[-0.02em]
							md:mt-[calc(var(--hero-unit)*33)]
							md:w-[calc(var(--hero-unit)*550.69)]
							md:text-[length:calc(var(--hero-unit)*32.32)]
						"
					>
						Solicite seu diagnóstico individual e gratuito com o time
						da{" "}
						<span className="font-bold italic md:font-normal md:not-italic">
							Aliança Divergente
						</span>{" "}
						e descubra quais{" "}
						<span className="font-bold italic md:font-normal md:not-italic">
							Padrões e Pré-Quedas
						</span>{" "}
						se repetem na sua vida e onde está a falta de{" "}
						<span className="font-bold italic md:font-normal md:not-italic">
							Permissão
						</span>{" "}
						que impede você de avançar.
					</p>

					<a
						href="https://aliancadivergentead.typeform.com/to/kMUFLWZ8?utm_source=xxxxx&utm_medium=xxxxx&utm_campaign=xxxxx&utm_term=xxxxx&utm_content=xxxxx&typeform-source=planner.cloud.microsoft"
						className="
							mt-[calc(var(--hero-unit)*14)]
							flex
							h-[calc(var(--hero-unit)*56)]
							w-[calc(var(--hero-unit)*350)]
							items-center
							justify-center
							rounded-full
							border-x-2
							border-[#00BC71]
							px-[calc(var(--hero-unit)*12)]
							py-[calc(var(--hero-unit)*14)]
							text-center
							font-sans
							font-bold
							uppercase
							text-white
							text-[length:calc(var(--hero-unit)*16)]
							leading-tight
							transition-[filter]
							duration-200
							hover:brightness-110
							focus-visible:outline
							focus-visible:outline-2
							focus-visible:outline-offset-4
							focus-visible:outline-[#006D41]
							md:mt-[calc(var(--hero-unit)*33)]
							md:h-[calc(var(--hero-unit)*84.87)]
							md:w-[calc(var(--hero-unit)*530.43)]
							md:border-x-[3.03px]
							md:px-[calc(var(--hero-unit)*18.19)]
							md:py-[calc(var(--hero-unit)*21.22)]
							md:text-[length:calc(var(--hero-unit)*24)]
						"
						style={{
							background:
								"radial-gradient(100.26% 100% at 50% 0%, #00BC71 0%, rgba(12, 112, 72, 0) 100%), linear-gradient(0deg, #006D41, #006D41)",
						}}
					>
						QUERO MEU DIAGNÓSTICO
					</a>

					<p
						className="
							mt-[calc(var(--hero-unit)*11)]
							w-[calc(var(--hero-unit)*350)]
							text-center
							text-[length:calc(var(--hero-unit)*10.6)]
							font-normal
							leading-[135%]
							tracking-normal
							md:mt-[calc(var(--hero-unit)*33)]
							md:w-[calc(var(--hero-unit)*530.43)]
							md:text-[length:calc(var(--hero-unit)*17.57)]
						"
					>
						<span className="font-bold md:font-normal">
							Atendimento gratuito,
						</span>{" "}
						sujeito à análise e aprovação da ficha.
					</p>
				</div>

				<div hidden className="hidden">
					<div className="absolute left-[53.2px] top-[430px] w-[267.28px] max-w-[calc(100%-70px)] [&_form]:!gap-2 [&_form]:!space-y-2 md:left-[84px] md:top-[548px] md:w-[410.93px] md:max-w-none md:[&_form]:!gap-3 md:[&_form]:!space-y-3">
						<LeadCaptureForm
							formName={formName}
							onSubmit={onSubmit}
							submitError={submitError}
							submitLabel="ENTRAR NA LISTA DE ESPERA"
							emailInputClassName="h-[33.88px] w-full !rounded-[2.05px] border border-white bg-white px-4 [font-family:'Bricolage_Grotesque',sans-serif] text-[11px] font-light text-[#07242C] placeholder:text-[#07242C] focus:outline-none md:h-[40.54px] md:!rounded-[2.46px] md:px-5 md:text-[14px]"
							ddiSelectClassName="h-[33.88px] !rounded-l-[2.05px] !rounded-r-none border border-r-0 border-white bg-white py-0 pl-9 pr-2 [font-family:'Bricolage_Grotesque',sans-serif] text-[11px] text-[#07242C] focus:outline-none md:h-[40.54px] md:!rounded-l-[2.46px] md:pl-11 md:text-[14px]"
							phoneInputClassName="!h-[33.88px] w-full !rounded-l-none !rounded-r-[2.05px] border border-l-0 border-white bg-white px-3 py-0 [font-family:'Bricolage_Grotesque',sans-serif] text-[11px] font-light text-[#07242C] placeholder:text-[#07242C] focus:outline-none md:!h-[40.54px] md:!rounded-r-[2.46px] md:px-4 md:text-[14px]"
							buttonClassName="h-[40px] w-full rounded-full border border-[#00B46C] bg-gradient-to-r from-[#008C57] to-[#00A96B] px-4 [font-family:'Bricolage_Grotesque',sans-serif] text-[11px] font-bold uppercase text-white shadow-[0_0_18px_rgba(0,174,105,0.28)] transition-all hover:brightness-110 md:h-[52px] md:text-[12px]"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}