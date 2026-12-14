import Link from "next/link";
import { TAGLINE } from "@/lib/config";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo${light ? " logo--light" : ""}`} aria-label="IMPRESSION home">
      <span className="logo__word">IMPRESSION</span>
      <span className="logo__tag">{TAGLINE}</span>
    </Link>
  );
}
