import { getContent } from "@/content";
import { ogImage, ogSize } from "@/site/og-image";

export const alt = getContent("en").seo.title;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("en");
}
