import type { Metadata } from "next";
import Link from "next/link";
import { CALL, HELP_CALL } from "../../data/offers";

export const metadata: Metadata = {
  title: "Book a call · Gautam",
  description: "Book a 1:1 call about your app, launch or growth",
};

// Payments run through Razorpay Payment Pages (INR). Pay, then I email to schedule.
const CALL_PAGES = [
  { title: "1:1 call", price: CALL.price, url: "https://rzp.io/rzp/8r45Uwd" },
  { title: HELP_CALL.title, price: HELP_CALL.price, url: "https://rzp.io/rzp/sl2B81rm" },
];

export default function CallPage() {
  return (
    <div className="docs-page call-page">
      <Link href="/products/" className="docs-back">
        ← Products
      </Link>
      <h1 className="font-serif docs-title">Book a call</h1>
      <p className="call-meta">
        Pay below and I&apos;ll email you to lock a time and send a Google Meet link
      </p>
      <div className="call-kinds">
        {CALL_PAGES.map((c) => (
          <a
            key={c.url}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="call-kind"
          >
            {c.title} <span>{c.price}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
