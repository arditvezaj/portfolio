import { siteMetadata, siteViewport } from "@/site/metadata";
import { SiteLayout } from "@/site/site-layout";

export const metadata = siteMetadata("de");
export const viewport = siteViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="de">{children}</SiteLayout>;
}
