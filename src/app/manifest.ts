import type { MetadataRoute } from "next";
import { getContent } from "@/content";

export default function manifest(): MetadataRoute.Manifest {
  const { person, seo } = getContent("en");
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
