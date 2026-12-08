import assert from "node:assert/strict";

const origin = new URL(process.env.CHECK_SITE_URL ?? "http://localhost:3187");
assert.ok(["localhost", "127.0.0.1"].includes(origin.hostname), "Payment fixture checks are local-only");
const mode = process.env.CHECK_EXPECTED_MODE ?? "test";
assert.ok(["test", "live", "unavailable"].includes(mode));
const response = await fetch(new URL("/buy", origin), { redirect: "error" });
assert.equal(response.status, 200);
assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
const html = await response.text();
assert.ok(html.includes(`data-checkout-mode="${mode}"`));
if (mode === "unavailable") {
  assert.ok(!/href="https:\/\/(?:test\.)?checkout\.dodopayments\.com/.test(html));
} else {
  const link = html.match(/href="(https:\/\/(?:test\.)?checkout\.dodopayments\.com\/[^\"]+)"/)?.[1];
  assert.ok(link);
  const url = new URL(link.replaceAll("&amp;", "&"));
  assert.equal(url.host, mode === "live" ? "checkout.dodopayments.com" : "test.checkout.dodopayments.com");
  assert.equal(url.searchParams.get("quantity"), "1");
  assert.equal(url.searchParams.get("redirect_url"), new URL("/purchase-complete", origin).href);
  assert.equal(html.includes("This is a test checkout"), mode === "test");
  assert.equal(html.includes("Download Kopy for Mac"), mode === "live");
}
const returned = await fetch(new URL("/purchase-complete?status=succeeded&payment_id=pay_unverified_fixture&license_key=private_fixture_key", origin));
assert.equal(returned.status, 200);
assert.equal(returned.headers.get("referrer-policy"), "no-referrer");
assert.match(returned.headers.get("x-robots-tag") ?? "", /noindex/);
const body = await returned.text();
assert.match(body, /This page does not confirm a payment or unlock Kopy/);
assert.ok(!body.includes("private_fixture_key") && !body.includes("pay_unverified_fixture"));
process.stdout.write(`PASS real Next.js HTTP ${mode} checkout and untrusted return. No checkout was opened or payment made.\n`);
