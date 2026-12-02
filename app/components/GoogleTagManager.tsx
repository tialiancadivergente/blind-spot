"use client";

import { useEffect } from "react";
import { useParams, usePathname } from "next/navigation";
import TagManager from "react-gtm-module";

const GTM_VERSIONS = ["v5", "v11", "v12", "v15", "v16", "v17"];

const GTM_ORGANICO_V18 = "GTM-KL8GTFZ";

const GoogleTagManager = () => {
  const pathname = usePathname();

  const params = useParams<{
    version?: string | string[];
    temperature?: string | string[];
  }>();

  useEffect(() => {
    const version = Array.isArray(params.version)
      ? params.version[0]
      : params.version;

    const temperature = Array.isArray(params.temperature)
      ? params.temperature[0]
      : params.temperature;

    const validVersion = GTM_VERSIONS.includes(version ?? "");

    const validTemperature = ["f", "q", "m", "t", "i"].includes(
      temperature ?? ""
    );

    const isV18Organic =
      pathname?.startsWith("/opc/v18/") &&
      version === "v18" &&
      temperature === "org";

    const gtmId = isV18Organic
      ? GTM_ORGANICO_V18
      : validVersion && validTemperature
        ? "GTM-MHC745NZ"
        : "";

    if (!gtmId) return;

    const alreadyInitialized = document.querySelector(
      `script[src*="googletagmanager.com/gtm.js"][src*="id=${gtmId}"]`
    );

    if (alreadyInitialized) return;

    TagManager.initialize({ gtmId });
  }, [pathname, params.version, params.temperature]);

  return null;
};

export default GoogleTagManager;