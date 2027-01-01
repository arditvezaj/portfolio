import type { MetadataRoute } from "next";
import { person, seo } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seo.title,
    short_name: person.name,
    description: seo.description,
    start_url: "/",
    display: "browser",
    background_color: "#0f2329",
    theme_color: "#0f2329",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
