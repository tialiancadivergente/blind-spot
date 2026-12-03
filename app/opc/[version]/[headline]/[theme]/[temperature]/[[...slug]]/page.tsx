"use client";

import SplashScreenOdp from "@/app/components/SplashScreenOdp";
import Formv10 from "@/app/opc/[version]/v10";
import Formv11 from "@/app/opc/[version]/v11";
import Formv12 from "@/app/opc/[version]/v12";
import Formv13 from "@/app/opc/[version]/v13";
import Formv14 from "@/app/opc/[version]/v14";
import Formv15 from "@/app/opc/[version]/v15";
import Formv16 from "@/app/opc/[version]/v16";
import Formv17 from "@/app/opc/[version]/v17";
import Formv18 from "@/app/opc/[version]/v18";
import Formv19 from "@/app/opc/[version]/v19";
import Formv4 from "@/app/opc/[version]/v4";
import Formv5 from "@/app/opc/[version]/v5";
import Formv6 from "@/app/opc/[version]/v6";
import Formv7 from "@/app/opc/[version]/v7";
import Formv8 from "@/app/opc/[version]/v8";
import Formv9 from "@/app/opc/[version]/v9";
import { useParams } from "next/navigation";

export default function Home() {
	const { version } = useParams();

		if (version === "v19") {
		return (
			<SplashScreenOdp>
				<Formv19 />
			</SplashScreenOdp>
		);
	}

		if (version === "v18") {
		return (
			<SplashScreenOdp>
				<Formv18 />
			</SplashScreenOdp>
		);
	}

	// v15–v17 sem splash: as páginas de vendas não usam os assets que o splash pré-carrega
	if (version === "v17") {
		return <Formv17 />;
	}

	if (version === "v16") {
		return <Formv16 />;
	}

	if (version === "v15") {
		return <Formv15 />;
	}

		if (version === "v14") {
		return (
			<SplashScreenOdp>
				<Formv14 />
			</SplashScreenOdp>
		);
	}

		if (version === "v13") {
		return (
			<SplashScreenOdp>
				<Formv13 />
			</SplashScreenOdp>
		);
	}

		if (version === "v12") {
		return (
			<SplashScreenOdp>
				<Formv12 />
			</SplashScreenOdp>
		);
	}

		if (version === "v11") {
		return (
			<SplashScreenOdp>
				<Formv11 />
			</SplashScreenOdp>
		);
	}

		if (version === "v10") {
		return (
			<SplashScreenOdp>
				<Formv10 />
			</SplashScreenOdp>
		);
	}

		if (version === "v9") {
		return (
			<SplashScreenOdp>
				<Formv9 />
			</SplashScreenOdp>
		);
	}

		if (version === "v8") {
		return (
			<SplashScreenOdp>
				<Formv8 />
			</SplashScreenOdp>
		);
	}

	if (version === "v7") {
		return (
			<SplashScreenOdp>
				<Formv7 />
			</SplashScreenOdp>
		);
	}

	if (version === "v6") {
		return (
			<SplashScreenOdp>
				<Formv6 />
			</SplashScreenOdp>
		);
	}

	if (version === "v5") {
		return (
			<SplashScreenOdp>
				<Formv5 />
			</SplashScreenOdp>
		);
	}

	return (
		<SplashScreenOdp>
			<Formv4 />
		</SplashScreenOdp>
	);
}