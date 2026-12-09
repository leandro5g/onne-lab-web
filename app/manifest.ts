import type { MetadataRoute } from "next";

import { site } from "@/shared/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.institutionalName,
    short_name: site.name,
    description: site.description,
    lang: "pt-BR",
    start_url: "/",
    display: "browser",
    background_color: site.themeColor,
    theme_color: site.themeColor,
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icone-192.png", type: "image/png", sizes: "192x192" },
      { src: "/icone-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
