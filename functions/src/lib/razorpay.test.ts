import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { isTestKey, verifyRazorpay } from "./razorpay";

const secret = "whsec_razorpay_test";
const body = JSON.stringify({ event: "payment_link.paid", payload: { payment: { entity: { id: "pay_1" } } } });
const sign = (payload: string, key = secret) => createHmac("sha256", key).update(payload).digest("hex");

describe("verifyRazorpay", () => {
  it("accepts a correctly signed body", () => {
    expect(verifyRazorpay(body, sign(body), secret)).toBe(true);
  });
  it("rejects a tampered body", () => {
    expect(verifyRazorpay(body.replace("pay_1", "pay_9"), sign(body), secret)).toBe(false);
  });
  it("rejects the wrong secret", () => {
    expect(verifyRazorpay(body, sign(body, "other"), secret)).toBe(false);
  });
  it("rejects a missing signature", () => {
    expect(verifyRazorpay(body, undefined, secret)).toBe(false);
  });
});

describe("isTestKey", () => {
  it("tells test keys from live", () => {
    expect(isTestKey("rzp_test_abc")).toBe(true);
    expect(isTestKey("rzp_live_abc")).toBe(false);
  });
});
