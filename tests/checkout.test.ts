import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { checkoutConfiguration } from "../lib/checkout";

const origin = new URL("https://kopy.live");
const testURL = "https://test.checkout.dodopayments.com/buy/pdt_fixture";
const live = {
  origin, mode: "live", liveApproved: "true", releaseReady: "true",
  liveProductID: "pdt_livefixture", downloadURL: "https://kopy.live/downloads/Kopy-1.0.dmg",
};

test("default and explicit test modes never select live checkout, even with live settings present", () => {
  for (const mode of [undefined, "test"]) {
    const result = checkoutConfiguration({ ...live, mode, testURL });
    assert.equal(result.kind, "test");
    if (result.kind === "test") assert.equal(result.url.host, "test.checkout.dodopayments.com");
  }
  assert.equal(checkoutConfiguration({ origin }).kind, "unavailable");
  assert.equal(checkoutConfiguration({ ...live, mode: "production", testURL }).kind, "unavailable");
});

test("a live checkout requires approval, release readiness, a distinct product and a valid release download", () => {
  for (const overrides of [
    { liveApproved: undefined }, { liveApproved: "false" }, { liveApproved: "TRUE" },
    { releaseReady: undefined }, { releaseReady: "false" }, { downloadURL: undefined },
    { liveProductID: undefined }, { liveProductID: "pdt_" }, { liveProductID: "pdt_bad/id" },
    { liveProductID: "pdt_0NsPDl29pt5oZjvWyJ5FU" },
    { liveProductID: "pdt_" + "x".repeat(97) },
  ]) assert.equal(checkoutConfiguration({ ...live, ...overrides, testURL }).kind, "unavailable");
  const result = checkoutConfiguration(live);
  assert.equal(result.kind, "live");
  if (result.kind === "live") {
    assert.equal(result.url.href, "https://checkout.dodopayments.com/buy/pdt_livefixture?quantity=1&redirect_url=https%3A%2F%2Fkopy.live%2Fpurchase-complete");
    assert.equal(result.download.href, live.downloadURL);
  }
});

test("checkout URLs reject live hosts in test mode, spoofing, credentials, ports and unsupported paths", () => {
  for (const value of [
    "javascript:alert(1)", "https://checkout.dodopayments.com/buy/pdt_live",
    "https://test.checkout.dodopayments.com.evil.example/buy/pdt_123",
    "https://test.checkout.dodopayments.com@evil.example/buy/pdt_123",
    "https://user:secret@test.checkout.dodopayments.com/buy/pdt_123",
    "http://test.checkout.dodopayments.com/buy/pdt_123",
    "https://test.checkout.dodopayments.com:4430/buy/pdt_123",
    "https://test.checkout.dodopayments.com/redirect/elsewhere",
    "https://test.checkout.dodopayments.com/buy/pdt_123#fragment",
    "https://test.checkout.dodopayments.com/session/cks_123",
  ]) assert.equal(checkoutConfiguration({ origin, testURL: value }).kind, "unavailable", value);
  const result = checkoutConfiguration({ origin, testURL: `${testURL}?quantity=9&redirect_url=https://evil.example&license_key=private` });
  assert.equal(result.kind, "test");
  if (result.kind === "test") {
    assert.equal(result.url.searchParams.get("quantity"), "1");
    assert.equal(result.url.searchParams.get("redirect_url"), "https://kopy.live/purchase-complete");
    assert.equal(result.url.searchParams.size, 2);
  }
});

test("live download links accept owned release assets and refuse arbitrary destinations", () => {
  for (const downloadURL of [
    "http://kopy.live/downloads/Kopy.zip", "https://evil.example/Kopy.dmg",
    "https://user:secret@kopy.live/downloads/Kopy.dmg",
    "https://kopy.live:444/downloads/Kopy.dmg", "https://kopy.live/buy",
    "https://kopy.live/downloads/Kopy.dmg?license_key=private",
    "https://github.com/another-owner/kopy/releases/download/v1/Kopy.zip",
    "https://github.com/karthiknadar1204/kopy-releases-evil/releases/download/v1/Kopy.zip",
    "https://github.com/karthiknadar1204/kopy-releases/releases/download/v1/Kopy.zip?token=private",
  ]) assert.equal(checkoutConfiguration({ ...live, downloadURL }).kind, "unavailable", downloadURL);
  for (const repository of ["kopy", "kopy-releases"]) {
    assert.equal(checkoutConfiguration({ ...live,
      downloadURL: `https://github.com/karthiknadar1204/${repository}/releases/download/v1/Kopy.zip`,
    }).kind, "live");
  }
});

test("release facts and public representations agree in isolated test, live and unapproved processes", () => {
  for (const [mode, approved, expected] of [
    ["test", "false", "test"], ["live", "true", "live"], ["live", "false", "unavailable"],
  ]) {
    const result = spawnSync(process.execPath, ["--import", "tsx", "scripts/verify-release-content.ts"], {
      encoding: "utf8",
      env: { ...process.env, SITE_URL: origin.href, DODO_CHECKOUT_MODE: mode,
        DODO_TEST_CHECKOUT_URL: testURL, DODO_LIVE_PRODUCT_ID: "pdt_livefixture",
        DODO_LIVE_APPROVED: approved, KOPY_RELEASE_READY: "true",
        KOPY_DOWNLOAD_URL: live.downloadURL, CHECK_EXPECTED_MODE: expected },
    });
    assert.equal(result.status, 0, result.stderr || result.stdout);
  }
});
