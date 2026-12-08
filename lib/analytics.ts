import type { BeforeSendEvent } from "@vercel/analytics/next";

export function publicPageView(
  event: BeforeSendEvent,
  publicPaths: readonly string[],
): BeforeSendEvent | null {
  if (event.type !== "pageview") return null;
  try {
    const url = new URL(event.url);
    if (url.origin !== "https://kopy.live" || !publicPaths.includes(url.pathname))
      return null;
    return { type: "pageview", url: `${url.origin}${url.pathname}` };
  } catch {
    return null;
  }
}
