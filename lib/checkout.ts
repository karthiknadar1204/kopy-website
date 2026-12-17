export type Checkout =
  | { kind: "unavailable" }
  | { kind: "test"; url: URL }
  | { kind: "live"; url: URL; download: URL };

type CheckoutSettings = {
  mode?: string;
  testURL?: string;
  liveProductID?: string;
  liveApproved?: string;
  releaseReady?: string;
  downloadURL?: string;
  origin: URL;
};

function releaseDownload(value: string | undefined, origin: URL): URL | undefined {
  if (!value) return;
  try {
    const url = new URL(value);
    const ownedDownload = url.origin === origin.origin && url.pathname.startsWith("/downloads/");
    const githubRelease = url.hostname === "github.com" &&
      /^\/karthiknadar1204\/kopy(?:-releases)?\/releases\/download\//.test(url.pathname);
    if (url.protocol === "https:" && !url.port && !url.username && !url.password &&
        !url.search && !url.hash && /\.(dmg|zip)$/.test(url.pathname) &&
        (ownedDownload || githubRelease)) return url;
  } catch { /* Invalid deployment configuration leaves checkout unavailable. */ }
}

export function checkoutConfiguration(settings: CheckoutSettings): Checkout {
  const mode = settings.mode ?? "test";
  if (mode === "live") {
    const download = releaseDownload(settings.downloadURL, settings.origin);
    if (settings.liveApproved !== "true" || settings.releaseReady !== "true" || !download ||
        !settings.liveProductID || !/^pdt_[A-Za-z0-9_]{1,96}$/.test(settings.liveProductID) ||
        settings.liveProductID === "pdt_0NsPDl29pt5oZjvWyJ5FU") return { kind: "unavailable" };
    const url = new URL(`/buy/${settings.liveProductID}`, "https://checkout.dodopayments.com");
    url.searchParams.set("quantity", "1");
    url.searchParams.set("redirect_url", new URL("/purchase-complete", settings.origin).href);
    return { kind: "live", url, download };
  }
  if (mode !== "test" || !settings.testURL) return { kind: "unavailable" };
  try {
    const url = new URL(settings.testURL);
    if (url.protocol !== "https:" || url.hostname !== "test.checkout.dodopayments.com" ||
        url.port || url.username || url.password || url.hash ||
        !/^\/buy\/pdt_[A-Za-z0-9_]{1,96}\/?$/.test(url.pathname)) return { kind: "unavailable" };
    url.search = new URLSearchParams({
      quantity: "1", redirect_url: new URL("/purchase-complete", settings.origin).href,
    }).toString();
    return { kind: "test", url };
  } catch { return { kind: "unavailable" }; }
}
