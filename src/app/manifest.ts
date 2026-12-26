import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SabelaLogic",
    short_name: "SabelaLogic",
    description:
      "Web, app and software development studio in Bloemfontein, Free State, South Africa.",
    start_url: "/",
    display: "standalone",
    background_color: "#080807",
    theme_color: "#080807",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
