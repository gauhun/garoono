import { createHmac, timingSafeEqual } from "node:crypto";

export type RazorpayCreds = { keyId: string; keySecret: string };

const API = "https://api.razorpay.com/v1";
const auth = (c: RazorpayCreds) => `Basic ${Buffer.from(`${c.keyId}:${c.keySecret}`).toString("base64")}`;

// Test keys are rzp_test_…, live keys rzp_live_…; used to keep test bookings off the public list
export const isTestKey = (keyId: string) => keyId.startsWith("rzp_test");

// A hosted Razorpay page for one held slot. notes come back on the webhook; the buyer is sent to callback_url when paid.
export async function createPaymentLink(
  c: RazorpayCreds,
  p: { amount: number; kind: "call" | "help"; slot: string; holdId: string; name: string; email: string },
): Promise<string> {
  const res = await fetch(`${API}/payment_links`, {
    method: "POST",
    headers: { Authorization: auth(c), "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: p.amount,
      currency: "INR",
      accept_partial: false,
      description: p.kind === "help" ? "App building help call (30 min)" : "1:1 call (30 min)",
      customer: { name: p.name, email: p.email },
      // We send the Google Meet invite ourselves, so Razorpay sends nothing
      notify: { sms: false, email: false },
      reminder_enable: false,
      notes: { slot: p.slot, hold: p.holdId, kind: p.kind },
      callback_url: "https://garoono.in/call/",
      callback_method: "get",
    }),
  });
  if (!res.ok) throw new Error(`Razorpay payment_links ${res.status}`);
  return ((await res.json()) as { short_url: string }).short_url;
}

export async function refundPayment(c: RazorpayCreds, paymentId: string, reason: string) {
  const res = await fetch(`${API}/payments/${encodeURIComponent(paymentId)}/refund`, {
    method: "POST",
    headers: { Authorization: auth(c), "Content-Type": "application/json" },
    body: JSON.stringify({ notes: { reason } }),
  });
  if (!res.ok) throw new Error(`Razorpay refund ${res.status}`);
}

// Razorpay webhook: HMAC-SHA256 hex of the raw body, in header x-razorpay-signature
export function verifyRazorpay(rawBody: string, signature: string | undefined, secret: string): boolean {
  if (!signature) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const given = Buffer.from(signature);
  const want = Buffer.from(expected);
  return given.length === want.length && timingSafeEqual(given, want);
}
