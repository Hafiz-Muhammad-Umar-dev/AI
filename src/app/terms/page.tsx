import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function Terms() {
  return (
    <div className="page container container--narrow prose">
      <h1 className="page__title">Terms of Service</h1>
      <p>Placeholder — replace this page with the store&apos;s final terms of service before launch.</p>
      <p>All sales are final with no returns or exchanges. Please review the Size Guide or message us on WhatsApp for exact garment measurements before placing an order.</p>
    </div>
  );
}
