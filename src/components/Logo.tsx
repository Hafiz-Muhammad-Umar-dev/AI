import Link from "next/link";
import Image from "next/image";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo${light ? " logo--light" : ""}`} aria-label="IMPRESSION home">
      <Image 
        src="/images/logo.png" 
        alt="IMPRESSION UAE" 
        width={140} 
        height={50} 
        className="logo__img"
        priority
      />
      <span className="logo__text">ImpressionFashio</span>
    </Link>
  );
}
