"use client";

import React from "react";
import localFont from "next/font/local";
import { CalendarDays, Check, ShieldCheck } from "lucide-react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

/*
 * Fontes hospedadas no projeto (public/v15/fonts, subconjunto latino do Google Fonts).
 * Evita baixar do Google Fonts durante o build: a resposta varia por região e
 * já quebrou o deploy na Vercel ("An error occurred in `next/font`").
 */
const spectral = localFont({
	src: [
		{ path: "../../../../public/v15/fonts/spectral-400.woff2", weight: "400", style: "normal" },
		{ path: "../../../../public/v15/fonts/spectral-400-italic.woff2", weight: "400", style: "italic" },
		{ path: "../../../../public/v15/fonts/spectral-700.woff2", weight: "700", style: "normal" },
		{ path: "../../../../public/v15/fonts/spectral-700-italic.woff2", weight: "700", style: "italic" },
	],
	display: "swap",
	variable: "--font-spectral",
	fallback: ["Georgia", "serif"],
});

const bricolage = localFont({
	src: "../../../../public/v15/fonts/bricolage-grotesque.woff2",
	weight: "400 700",
	style: "normal",
	display: "swap",
	variable: "--font-bricolage",
	fallback: ["Arial", "sans-serif"],
});

/* Paleta herdada da v11 (referência visual) */
export const COLORS = {
	dark: "#07232C",
	darkDeep: "#062027",
	gold: "#C0964B",
	cream: "#E5E1D1",
	footer: "#104448",
} as const;

export const SERIF = "[font-family:var(--font-spectral),'Spectral',serif]";

export function PageShell({ children }: { children: React.ReactNode }) {
	return (
		<main
			className={cn(
				spectral.variable,
				bricolage.variable,
				"w-full overflow-x-hidden bg-[#07232C] font-raleway text-white antialiased [&_h1]:[text-wrap:balance] [&_h2]:[text-wrap:balance] [&_h3]:[text-wrap:balance] [&_li]:[text-wrap:pretty] [&_p]:[text-wrap:pretty]"
			)}
		>
			{children}
		</main>
	);
}

/* ---------- Seções ---------- */

export function DarkSection({
	id,
	children,
	className,
	labelledBy,
}: {
	id?: string;
	children: React.ReactNode;
	className?: string;
	labelledBy?: string;
}) {
	return (
		<section
			id={id}
			aria-labelledby={labelledBy}
			className={cn(
				"relative w-full bg-[#07232C] bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.018)_0px,rgba(255,255,255,0.018)_1px,transparent_1px,transparent_9px)] text-white",
				className
			)}
		>
			{children}
		</section>
	);
}

export function PaperSection({
	id,
	children,
	className,
	labelledBy,
	withSeal = false,
}: {
	id?: string;
	children: React.ReactNode;
	className?: string;
	labelledBy?: string;
	withSeal?: boolean;
}) {
	return (
		<section
			id={id}
			aria-labelledby={labelledBy}
			className={cn(
				"relative w-full overflow-hidden bg-[#E5E1D1] bg-[url('/v15/paper.webp')] bg-cover bg-center text-[#07242C]",
				className
			)}
		>
			{withSeal && (
				<img
					src="/v15/seal.webp"
					alt=""
					aria-hidden="true"
					width={360}
					height={360}
					loading="lazy"
					decoding="async"
					className="pointer-events-none absolute right-[5%] top-1/2 hidden h-auto w-[min(28vw,360px)] -translate-y-1/2 lg:block"
				/>
			)}
			{children}
		</section>
	);
}

export function Container({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"relative mx-auto w-full max-w-[1280px] px-6 lg:px-8 xl:px-[30px]",
				className
			)}
		>
			{children}
		</div>
	);
}

/** Borda de papel rasgado entre seções. */
export function TornEdge({
	from,
}: {
	from: "paper" | "dark";
}) {
	const src =
		from === "paper"
			? "/v15/torn-paper-to-dark.webp"
			: "/v15/torn-dark-to-paper.webp";
	return (
		<div
			aria-hidden="true"
			className="relative z-10 -my-px h-[22px] w-full bg-[length:auto_100%] bg-left bg-repeat-x md:h-[46px]"
			style={{ backgroundImage: `url('${src}')` }}
		/>
	);
}

/* ---------- Tipografia ---------- */

export function Brand({ className }: { className?: string }) {
	return (
		<p
			className={cn(
				SERIF,
				"m-0 w-max whitespace-nowrap text-[23.59px] font-bold leading-[1.1] text-white md:text-[28px]",
				className
			)}
		>
			O Ponto <span className="text-[#C0964B]">Cego</span>
		</p>
	);
}

export function EventLine({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("flex items-start gap-[8px]", className)}>
			<CalendarDays
				className="mt-[3px] h-[14px] w-[14px] shrink-0 text-[#C0964B]"
				strokeWidth={1.8}
				aria-hidden="true"
			/>
			<span className="text-[13px] font-medium uppercase leading-[1.35] tracking-[0.02em] text-white md:text-[15px]">
				{children}
			</span>
		</div>
	);
}

export function Eyebrow({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<p
			className={cn(
				"m-0 text-[12px] font-bold uppercase tracking-[0.22em] text-[#C0964B] md:text-[13px]",
				className
			)}
		>
			{children}
		</p>
	);
}

export function Gold({ children }: { children: React.ReactNode }) {
	return <span className="text-[#C0964B]">{children}</span>;
}

/* ---------- Conversão ---------- */

export function CtaButton({
	href,
	children,
	className,
	trackingLabel,
}: {
	href: string;
	children: React.ReactNode;
	className?: string;
	trackingLabel?: string;
}) {
	const handleClick = () => {
		try {
			const w = window as typeof window & { dataLayer?: unknown[] };
			w.dataLayer = w.dataLayer || [];
			w.dataLayer.push({
				event: "begin_checkout",
				cta_label: trackingLabel ?? String(children),
				page_path: window.location.pathname,
			});
		} catch {
			/* tracking nunca bloqueia o clique */
		}
	};

	return (
		<a
			href={href}
			onClick={handleClick}
			className={cn(
				"inline-flex min-h-[52px] w-full max-w-[440px] items-center justify-center rounded-full [text-wrap:balance] border border-[#00B46C] bg-gradient-to-r from-[#008C57] to-[#00A96B] px-6 py-3 text-center [font-family:var(--font-bricolage),'Bricolage_Grotesque',sans-serif] text-[12px] font-bold uppercase leading-[1.3] tracking-[0.04em] text-white shadow-[0_0_18px_rgba(0,174,105,0.28)] transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C0964B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07232C] md:text-[13px]",
				className
			)}
		>
			{children}
		</a>
	);
}

export function PriceLine({
	tone = "dark",
	discountNote = "(90% de desconto)",
	className,
}: {
	tone?: "dark" | "paper";
	discountNote?: string | null;
	className?: string;
}) {
	const base = tone === "dark" ? "text-white" : "text-[#07242C]";
	return (
		<p
			className={cn(
				"m-0 flex flex-wrap items-baseline gap-x-[8px] gap-y-1 text-[16px] leading-[1.3] md:text-[17px]",
				base,
				className
			)}
		>
			<span>De</span>
			<s className="decoration-[#C0964B] decoration-2 opacity-80">R$ 500</s>
			<span>por</span>
			<strong
				className={cn(
					SERIF,
					"text-[30px] font-bold leading-none text-[#C0964B] md:text-[34px]"
				)}
			>
				R$ 27,00
			</strong>
			{discountNote && (
				<span className="text-[14px] font-semibold md:text-[15px]">
					{discountNote}
				</span>
			)}
		</p>
	);
}

export function GuaranteeLine({
	children,
	tone = "dark",
	className,
}: {
	children: React.ReactNode;
	tone?: "dark" | "paper";
	className?: string;
}) {
	return (
		<p
			className={cn(
				"m-0 flex items-start gap-[8px] text-[14px] leading-[1.4] md:text-[15px]",
				tone === "dark" ? "text-[#E5E1D1]" : "text-[#07242C]",
				className
			)}
		>
			<ShieldCheck
				className="mt-[1px] h-[18px] w-[18px] shrink-0 text-[#C0964B]"
				strokeWidth={1.8}
				aria-hidden="true"
			/>
			<span>{children}</span>
		</p>
	);
}

export function GuaranteeSeal({ className }: { className?: string }) {
	return (
		<div
			aria-hidden="true"
			className={cn(
				"flex h-[132px] w-[132px] shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#C0964B] bg-[#07232C] text-center shadow-[0_0_0_6px_rgba(192,150,75,0.15)]",
				className
			)}
		>
			<span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#C0964B]">
				Garantia
			</span>
			<span
				className={cn(SERIF, "text-[38px] font-bold leading-none text-white")}
			>
				100%
			</span>
			<span className="mt-[2px] text-[9px] font-bold uppercase tracking-[0.18em] text-[#C0964B]">
				Ponto Cego
			</span>
		</div>
	);
}

export function OfferItems({
	items,
	tone = "dark",
}: {
	items: React.ReactNode[];
	tone?: "dark" | "paper";
}) {
	return (
		<ul className="m-0 flex list-none flex-col gap-[12px] p-0">
			{items.map((item, i) => (
				<li
					key={i}
					className={cn(
						"flex items-start gap-[10px] text-[15px] leading-[1.45] md:text-[16px]",
						tone === "dark" ? "text-white" : "text-[#07242C]"
					)}
				>
					<span className="mt-[2px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#C0964B]">
						<Check
							className="h-[13px] w-[13px] text-[#07232C]"
							strokeWidth={3}
							aria-hidden="true"
						/>
					</span>
					<span>{item}</span>
				</li>
			))}
		</ul>
	);
}

/** Itens numerados (01, 02, 03) no estilo editorial da referência. */
export function NumberedList({
	items,
	tone = "dark",
}: {
	items: React.ReactNode[];
	tone?: "dark" | "paper";
}) {
	return (
		<ol className="m-0 grid list-none gap-[28px] p-0 md:grid-cols-3 md:gap-[32px]">
			{items.map((item, i) => (
				<li
					key={i}
					className={cn(
						"border-t pt-[18px]",
						tone === "dark" ? "border-[#C0964B]/40" : "border-[#07242C]/25"
					)}
				>
					<span
						className={cn(
							SERIF,
							"block text-[40px] font-bold leading-none text-[#C0964B]"
						)}
					>
						{String(i + 1).padStart(2, "0")}
					</span>
					<p
						className={cn(
							"mt-[14px] text-[17px] font-semibold leading-[1.4] md:text-[19px]",
							tone === "dark" ? "text-white" : "text-[#07242C]"
						)}
					>
						{item}
					</p>
				</li>
			))}
		</ol>
	);
}

/* ---------- Prova social ---------- */

export function TestimonialsGallery({
	images,
	title,
	tone = "dark",
}: {
	images: readonly string[];
	title?: React.ReactNode;
	tone?: "dark" | "paper";
}) {
	const trackRef = React.useRef<HTMLDivElement>(null);
	const [active, setActive] = React.useState(0);
	const [failed, setFailed] = React.useState<ReadonlySet<string>>(new Set());
	const shown = images.filter((src) => !failed.has(src));

	const slides = () =>
		Array.from(trackRef.current?.children ?? []) as HTMLElement[];

	/* Celular: um depoimento por vez; os pontos acompanham a rolagem. */
	const handleScroll = () => {
		const track = trackRef.current;
		const all = slides();
		if (!track || !all.length) return;
		const origin = all[0].offsetLeft;
		let nearest = 0;
		all.forEach((slide, i) => {
			const d = Math.abs(slide.offsetLeft - origin - track.scrollLeft);
			const best = Math.abs(all[nearest].offsetLeft - origin - track.scrollLeft);
			if (d < best) nearest = i;
		});
		setActive(nearest);
	};

	const goTo = (i: number) => {
		const track = trackRef.current;
		const all = slides();
		if (!track || !all[i]) return;
		track.scrollTo({ left: all[i].offsetLeft - all[0].offsetLeft, behavior: "smooth" });
	};

	if (!shown.length) return null;
	return (
		<div className="w-full">
			{title && (
				<p
					className={cn(
						SERIF,
						"mb-[18px] text-[22px] font-bold italic leading-[1.2] md:text-[26px]",
						tone === "dark" ? "text-[#E5E1D1]" : "text-[#07242C]"
					)}
				>
					{title}
				</p>
			)}
			<div
				ref={trackRef}
				onScroll={handleScroll}
				className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-[14px] overflow-x-auto px-6 pb-[10px] [scrollbar-width:none] md:[scrollbar-width:thin] lg:mx-0 lg:scroll-px-0 lg:px-0"
			>
				{shown.map((src, i) => (
					<div
						key={src}
						className="flex w-full shrink-0 snap-center justify-center md:w-auto md:snap-start"
					>
						<figure className="m-0 overflow-hidden rounded-[6px] border border-[#C0964B]/40 bg-[#0B2F38]">
							<img
								src={src}
								alt={`Depoimento ${i + 1} de participante do Ponto Cego`}
								width={500}
								height={1124}
								loading="lazy"
								decoding="async"
								className="block aspect-[500/1124] h-[min(calc((100vw-48px)*2.248),85vh)] w-auto max-w-none supports-[height:100svh]:h-[min(calc((100vw-48px)*2.248),85svh)] md:h-[460px] md:supports-[height:100svh]:h-[460px]"
								onError={() =>
									setFailed((prev) => new Set(prev).add(src))
								}
							/>
						</figure>
					</div>
				))}
			</div>

			{shown.length > 1 && (
				<div className="mt-[16px] flex justify-center gap-[8px] md:hidden">
					{shown.map((src, i) => (
						<button
							key={src}
							type="button"
							aria-label={`Ver depoimento ${i + 1} de ${shown.length}`}
							aria-current={i === active}
							onClick={() => goTo(i)}
							className={cn(
								"h-[8px] rounded-full transition-all",
								i === active ? "w-[22px] bg-[#C0964B]" : "w-[8px] bg-[#C0964B]/35"
							)}
						/>
					))}
				</div>
			)}
		</div>
	);
}

/* ---------- FAQ ---------- */

export interface FaqItem {
	q: string;
	a: React.ReactNode;
	/** true enquanto a resposta não for confirmada pelo time (aparece um selo "a confirmar"). */
	pending?: boolean;
}

export function FaqList({
	items,
	tone = "dark",
}: {
	items: FaqItem[];
	tone?: "dark" | "paper";
}) {
	const isDark = tone === "dark";
	return (
		<Accordion type="single" collapsible className="w-full">
			{items.map((item, i) => (
				<AccordionItem
					key={item.q}
					value={`faq-${i}`}
					className={isDark ? "border-[#C0964B]/30" : "border-[#07242C]/20"}
				>
					<AccordionTrigger
						className={cn(
							"py-[20px] text-left text-[17px] font-bold hover:no-underline md:text-[19px]",
							isDark ? "text-white" : "text-[#07242C]",
							"[&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-[#C0964B]"
						)}
					>
						{item.q}
					</AccordionTrigger>
					<AccordionContent
						className={cn(
							"pb-[20px] text-[15px] leading-[1.6] md:text-[16px]",
							isDark ? "text-[#E5E1D1]" : "text-[#07242C]/85"
						)}
					>
						{item.a}
						{item.pending && (
							<span className="ml-2 inline-block rounded-[3px] border border-dashed border-amber-400 px-[6px] py-[1px] align-middle text-[11px] font-bold uppercase tracking-[0.08em] text-amber-500">
								a confirmar
							</span>
						)}
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	);
}

/* ---------- Oferta ---------- */

export function OfferCard({
	checkoutUrl,
	eyebrow,
	items,
	ctaLabel = "Quero meu ingresso com 90% de desconto",
	children,
	className,
}: {
	checkoutUrl: string;
	eyebrow?: React.ReactNode;
	items: React.ReactNode[];
	/** null = cartão sem botão (o botão fica fora, depois da garantia). */
	ctaLabel?: string | null;
	/** Conteúdo extra entre a lista e o botão. */
	children?: React.ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"rounded-[8px] border border-[#C0964B] bg-[#07232C] p-[26px] text-white shadow-[0_24px_60px_rgba(7,35,44,0.35)] md:p-[44px]",
				className
			)}
		>
			{eyebrow && <Eyebrow className="mb-[22px]">{eyebrow}</Eyebrow>}

			<p className="m-0 text-[17px] text-[#E5E1D1]">
				De <s className="decoration-[#C0964B] decoration-2">R$ 500</s> por
			</p>
			<p
				className={cn(
					SERIF,
					"m-0 text-[64px] font-bold leading-none text-[#C0964B] md:text-[76px]"
				)}
			>
				R$ 27,00
			</p>
			<div className="mt-[28px] border-t border-[#C0964B]/30 pt-[24px]">
				<OfferItems items={items} />
			</div>

			{children}

			{ctaLabel && (
				<CtaButton href={checkoutUrl} className="mt-[32px] max-w-none">
					{ctaLabel}
				</CtaButton>
			)}
		</div>
	);
}

export function GuaranteeBlock({
	children,
	tone = "paper",
	className,
}: {
	children: React.ReactNode;
	tone?: "dark" | "paper";
	className?: string;
}) {
	return (
		<div
			className={cn(
				"flex flex-col items-center text-center lg:items-start lg:text-left",
				tone === "dark" ? "text-white" : "text-[#07242C]",
				className
			)}
		>
			<GuaranteeSeal />
			<h3
				className={cn(
					SERIF,
					"m-0 mt-[22px] text-[28px] font-bold leading-[1.15] md:text-[32px]"
				)}
			>
				Garantia Ponto Cego
			</h3>
			<div className="mt-[12px] max-w-[420px] text-[17px] leading-[1.5]">
				{children}
			</div>
		</div>
	);
}

/** Bloco de relato em primeira pessoa, com fio dourado à esquerda. */
export function StoryQuote({
	children,
	tone = "paper",
	className,
}: {
	children: React.ReactNode;
	tone?: "dark" | "paper";
	className?: string;
}) {
	return (
		<blockquote
			className={cn(
				"m-0 border-l-[3px] border-[#C0964B] pl-[20px] text-[17px] leading-[1.55] md:text-[18px]",
				tone === "dark" ? "text-[#E5E1D1]" : "text-[#07242C]",
				className
			)}
		>
			{children}
		</blockquote>
	);
}
