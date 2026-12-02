"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import TagManager from "react-gtm-module";

/** Versões que carregam o GTM-MHC745NZ (pixel da Meta 555283547092085). */
const GTM_VERSIONS = ["v5", "v11", "v12", "v15", "v16", "v17"];

const GoogleTagManager = () => {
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
    const validTemperature = ["f", "q", "m", "t", "i"].includes(temperature ?? "");

    const gtmId = validVersion && validTemperature ? "GTM-MHC745NZ" : "";

    if (!gtmId) return;

    TagManager.initialize({ gtmId });
  }, [params.version, params.temperature]);

  return null;
};

export default GoogleTagManager;