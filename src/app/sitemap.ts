import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://salvadoraconesa.es";

  return [
    {
      url: `${baseUrl}/`,
    },
    {
      url: `${baseUrl}/servicios`,
    },
    {
      url: `${baseUrl}/practica-yoga`,
    },
    {
      url: `${baseUrl}/banos-de-gong`,
    },
    {
      url: `${baseUrl}/nagna-yoga`,
    },
    {
      url: `${baseUrl}/mejorar-asanas`,
    },
    {
      url: `${baseUrl}/meditacion`,
    },
    {
      url: `${baseUrl}/puja-de-gong`,
    },
    {
      url: `${baseUrl}/gestalt`,
    },
    {
      url: `${baseUrl}/constelaciones`,
    },
    {
      url: `${baseUrl}/encuentros`,
    },
    {
      url: `${baseUrl}/ayuno`,
    },
    {
      url: `${baseUrl}/bienestar-experience`,
    },
    {
      url: `${baseUrl}/bienestar-experience/mas-alla-del-tumor`,
    },
    {
      url: `${baseUrl}/politica-de-privacidad`,
    },
    {
      url: `${baseUrl}/politica-de-cookies`,
    },
    {
      url: `${baseUrl}/ley-de-proteccion-de-datos`,
    },
  ];
}
