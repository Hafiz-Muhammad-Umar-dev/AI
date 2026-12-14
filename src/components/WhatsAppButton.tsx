"use client";

import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/config";
import { WhatsAppIcon } from "./Icon";

export function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <a className="wa-float" href={whatsappLink("Hello IMPRESSION, I would like to place an order.")} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon size={17} /> Order on WhatsApp
    </a>
  );
}
