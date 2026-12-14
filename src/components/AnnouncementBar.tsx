"use client";

import { usePathname } from "next/navigation";

export function AnnouncementBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="announce" role="note">
      <span>Pakistani style, thoughtfully selected</span>
      <span className="announce__dot" aria-hidden="true">•</span>
      <span>UAE delivery — details confirmed at order</span>
    </div>
  );
}
