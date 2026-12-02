/**
 * Checkout do ingresso O Ponto Cego (R$ 27).
 * Mesmo link usado na página WordPress OPC | OD | V7 | HIP4.
 * Os parâmetros da URL atual (utm_*, src, sck etc.) são repassados para o checkout.
 */
export const CHECKOUT_BASE_URL = "https://pay.hotmart.com/L108648501A?off=rbkia74p&bid=1796223254413";

export function buildCheckoutUrl(currentSearch: string): string {
	const url = new URL(CHECKOUT_BASE_URL);
	const incoming = new URLSearchParams(currentSearch);

	incoming.forEach((value, key) => {
		if (!url.searchParams.has(key)) {
			url.searchParams.set(key, value);
		}
	});

	return url.toString();
}
