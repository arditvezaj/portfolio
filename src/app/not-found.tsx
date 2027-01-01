import Link from "next/link";
import { Landscape } from "@/components/landscape";
import { buttonStyles } from "@/components/ui/links";

export default function NotFound() {
  return (
    <main className="home-ink relative isolate min-h-dvh">
      <Landscape />
      <div className="wrap pt-28">
        <h1 className="display text-[clamp(2.4rem,6vw,5rem)]">This page doesn’t exist</h1>
        <p className="mt-4 mb-8 text-lg">Everything on this site is on one page.</p>
        <Link href="/" className={buttonStyles.primary}>
          Go to the portfolio
        </Link>
      </div>
    </main>
  );
}
