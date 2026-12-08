import { checkoutConfiguration } from "./checkout";

export function siteOrigin(value: string | undefined): URL {
  if (!value) return new URL("https://kopy.live");
  const url = new URL(value);
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (
    (url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "SITE_URL must be an HTTPS origin, or an HTTP localhost origin for development.",
    );
  }
  return url;
}

export const site = {
  origin: siteOrigin(process.env.SITE_URL),
  indexable: process.env.SITE_INDEXABLE === "true",
  supportEmail: "karthiknadar1204@gmail.com",
  maker: "Karthik Nadar",
  minimumMacOS: "macOS 14 or later",
  price: "$2.99",
  updated: "2026-11-21",
};

export const checkout = checkoutConfiguration({
  origin: site.origin,
  mode: process.env.DODO_CHECKOUT_MODE,
  testURL: process.env.DODO_TEST_CHECKOUT_URL,
  liveProductID: process.env.DODO_LIVE_PRODUCT_ID,
  liveApproved: process.env.DODO_LIVE_APPROVED,
  releaseReady: process.env.KOPY_RELEASE_READY,
  downloadURL: process.env.KOPY_DOWNLOAD_URL,
});

export const liveSales = checkout.kind === "live";

export const productIdentity = `Kopy is a native clipboard manager and file shelf for ${site.minimumMacOS}, developed by ${site.maker}. It brings searchable copies, editable text snippets and file handoffs together at the edge of your screen.`;

export const productAvailability = liveSales
  ? `Kopy for Mac costs ${site.price} USD, paid once for one active Mac, with applicable taxes shown at checkout. Download it from the purchase page and activate it with the licence delivered by Dodo Payments.`
  : `Kopy for Mac is in prelaunch. The planned direct-download price is ${site.price} USD, paid once for one active Mac, with applicable taxes shown at checkout. A public signed installer is still being prepared; checkout remains test-only.`;

export function absolute(path: string): string {
  return new URL(path, site.origin).href;
}
