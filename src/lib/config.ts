export const SITE_NAME = "IMPRESSION";
export const TAGLINE = "Elegance in Every Thread.";
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "971562861355";
export const CURRENCY = "AED";
export const FREE_DELIVERY_THRESHOLD = 200;
export const DELIVERY_FEE = 15; // charged below the free-delivery threshold (adjust to the client's policy)

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Sample promo codes (percentage off). Edit or replace with a real backend lookup.
export const PROMO_CODES: Record<string, number> = { WELCOME10: 10 };
