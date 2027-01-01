import { siteMetadata, siteViewport } from "@/site/metadata";
import { SiteLayout } from "@/site/site-layout";

export const metadata = siteMetadata("sq");
export const viewport = siteViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="sq">{children}</SiteLayout>;
}
