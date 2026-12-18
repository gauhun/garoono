import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Calls paused · Gautam",
  robots: { index: false },
};

// Call payments are paused while the payment provider is switched off Dodo
export default function CallPage() {
  return (
    <div className="docs-page call-page">
      <Link href="/products/" className="docs-back">
        ← Products
      </Link>
      <h1 className="font-serif docs-title">Calls are paused</h1>
      <p className="call-meta">
        Booking is off for a bit while I move payments to a new provider, check back soon
      </p>
    </div>
  );
}
