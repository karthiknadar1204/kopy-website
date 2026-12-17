import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { documents, markdownPath } from "../lib/content";
import { checkout as configuredCheckout, siteOrigin } from "../lib/site";
assert.notEqual(
  process.env.CHECK_ALERT_TEST,
  "true",
  "Intentional Kopy alert-delivery test. The live website is unchanged; rerun with alert_test=false to verify recovery.",
);
const origin = siteOrigin(process.env.CHECK_SITE_URL);
const canonicalOrigin = siteOrigin(process.env.CHECK_CANONICAL_ORIGIN ?? origin.href);
assert.ok(
  process.env.CHECK_INDEXABLE === undefined ||
    process.env.CHECK_INDEXABLE === "true" ||
    process.env.CHECK_INDEXABLE === "false",
  "CHECK_INDEXABLE must be true or false",
);
const indexable = process.env.CHECK_INDEXABLE === "true";
const checkoutMode = process.env.CHECK_CHECKOUT_MODE ?? "test";
assert.ok(checkoutMode === "test" || checkoutMode === "live", "CHECK_CHECKOUT_MODE must be test or live");
const transactionPaths = new Set(["/buy", "/purchase-complete"]);
const htmlPaths = [
  ...documents.map((document) => document.path),
  "/buy",
  "/purchase-complete",
];
const paths = [
  ...htmlPaths,
  ...documents.map((document) => markdownPath(document.path)),
  "/sitemap.xml",
  "/robots.txt",
  "/llms.txt",
  "/llms-full.txt",
  "/ai.txt",
  "/opengraph-image",
];
const screenshots = new Set(documents.flatMap((document) => document.blocks.flatMap((block) => block.kind === "image" ? [block.src] : [])));
const knownPaths = new Set(paths);
if (configuredCheckout.kind === "live" && configuredCheckout.download.origin === canonicalOrigin.origin) {
  knownPaths.add(configuredCheckout.download.pathname);
}
const failures: string[] = [];
const deliveredHtml = new Map<string, string>();
const answerLinks: { source: string; path: string; id: string }[] = [];
for (const path of paths) {
  try {
    const response = await fetch(new URL(path, origin), {
      signal: AbortSignal.timeout(15000),
      redirect: "error",
    });
    assert.equal(response.status, 200, `${path}: ${response.status}`);
    if (path === "/opengraph-image") {
      assert.ok(
        response.headers.get("content-type")?.startsWith("image/"),
        "Share preview must be an image",
      );
      assert.ok(
        (await response.arrayBuffer()).byteLength > 0,
        "Share preview is empty",
      );
    } else {
      const content = await response.text();
      assert.ok(content.length > 0, `${path}: empty response`);
      if (path.endsWith(".md")) {
        assert.ok(
          response.headers.get("content-type")?.includes("text/markdown"),
          `${path}: incorrect type`,
        );
        assert.ok(
          response.headers.get("x-robots-tag")?.includes("noindex"),
          `${path}: missing noindex`,
        );
      }
      if (htmlPaths.includes(path)) {
        deliveredHtml.set(path, content);
        assert.ok(
          response.headers.get("content-type")?.includes("text/html"),
          `${path}: must remain HTML`,
        );
        const shouldIndex = indexable && !transactionPaths.has(path);
        const robots = content.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/)?.[1];
        assert.ok(robots, `${path}: robots metadata is missing`);
        assert.equal(
          /\bnoindex\b/.test(robots),
          !shouldIndex,
          `${path}: unexpected HTML index policy`,
        );
        assert.equal(
          /\bnoindex\b/.test(response.headers.get("x-robots-tag") ?? ""),
          !shouldIndex,
          `${path}: unexpected HTTP index policy`,
        );
        if (transactionPaths.has(path)) {
          assert.match(robots, /\bnofollow\b/, `${path}: transaction links must remain nofollow`);
          assert.match(response.headers.get("x-robots-tag") ?? "", /\bnofollow\b/);
        }
        const document = documents.find((entry) => entry.path === path);
        if (document) {
          assert.ok(
            content.includes(`href="${markdownPath(path)}"`) ||
              content.includes(`href="${new URL(markdownPath(path), canonicalOrigin).href}"`),
            `${path}: missing Markdown discovery link`,
          );
        }
        if (path === "/purchase-complete")
          assert.equal(
            response.headers.get("referrer-policy"),
            "no-referrer",
            "Checkout return parameters must not be forwarded in navigation referrers",
          );
        if (path === "/buy") {
          assert.ok(content.includes(`data-checkout-mode="${checkoutMode}"`), "Public checkout mode does not match the expected release state");
          const href = content.match(
            /href="(https:\/\/(?:test\.)?checkout\.dodopayments\.com\/[^\"]+)"/,
          )?.[1];
          assert.ok(href, "The configured Dodo checkout must be available");
          const checkout = new URL(href.replaceAll("&amp;", "&"));
          assert.equal(checkout.hostname, checkoutMode === "test" ? "test.checkout.dodopayments.com" : "checkout.dodopayments.com");
          assert.equal(checkout.searchParams.get("quantity"), "1");
          assert.equal(
            checkout.searchParams.get("redirect_url"),
            new URL("/purchase-complete", canonicalOrigin).href,
            "Dodo must return to the deployed canonical website",
          );
          if (checkoutMode === "live") {
            assert.equal(configuredCheckout.kind, "live", "Checker release configuration must match production");
            assert.ok(!content.includes("This is a test checkout"));
            assert.ok(!content.includes("Open test checkout"));
            if (configuredCheckout.kind === "live") {
              assert.ok(content.includes(`href="${configuredCheckout.download.href}"`), "Official download is missing");
            }
          }
        }
        if (path !== "/purchase-complete") {
          const canonical = content.match(
            /<link\b(?=[^>]*\brel="canonical")[^>]*>/,
          )?.[0];
          const canonicalHref = canonical?.match(/\bhref="([^"]+)"/)?.[1];
          assert.ok(canonicalHref, `${path}: canonical URL is missing`);
          assert.equal(
            new URL(canonicalHref).href,
            new URL(path, canonicalOrigin).href,
            `${path}: canonical must match the public HTML URL`,
          );
        }
        for (const match of content.matchAll(/href="(\/[^"?]*)"/g)) {
          const linkedUrl = new URL(match[1], origin);
          const linkedPath = linkedUrl.pathname;
          if (
            linkedPath.startsWith("/_next/") ||
            linkedPath.startsWith("/images/")
          )
            continue;
          assert.ok(
            knownPaths.has(linkedPath),
            `${path}: unknown internal destination ${linkedPath}`,
          );
          if (linkedUrl.hash) answerLinks.push({ source: path, path: linkedPath, id: linkedUrl.hash.slice(1) });
        }
      }
      if (path === "/sitemap.xml") {
        const sitemapUrls = [...content.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
          (match) => new URL(match[1]),
        );
        for (const url of sitemapUrls)
          assert.equal(url.origin, canonicalOrigin.origin, "Sitemap origin must match the canonical site");
        assert.deepEqual(
          sitemapUrls.map((url) => url.pathname).sort(),
          documents.map((document) => document.path).sort(),
          "Sitemap must contain canonical public HTML documents only",
        );
      }
      if (path === "/llms.txt") {
        for (const document of documents)
          assert.ok(content.includes(new URL(markdownPath(document.path), canonicalOrigin).href), `${document.path}: missing from llms.txt`);
      }
    }
    process.stdout.write(`PASS ${path}\n`);
  } catch (error) {
    failures.push(
      `${path}: ${error instanceof Error ? error.message : "request failed"}`,
    );
  }
}
if (checkoutMode === "live") {
  try {
    assert.equal(configuredCheckout.kind, "live");
    if (configuredCheckout.kind !== "live") throw new Error("Live download is not configured");
    const download = configuredCheckout.download;
    const filename = download.pathname.split("/").at(-1);
    assert.ok(filename && /^[A-Za-z0-9._-]+\.(zip|dmg)$/.test(filename), "Installer filename must identify an approved local artifact");
    const localAsset = await readFile(new URL(`../public/downloads/${filename}`, import.meta.url));
    let destination = download.origin === canonicalOrigin.origin ? new URL(download.pathname, origin) : download;
    const allowedOrigins = new Set([origin.origin, "https://github.com", "https://release-assets.githubusercontent.com"]);
    let response: Response | undefined;
    for (let attempt = 0; attempt < 4; attempt++) {
      assert.ok(allowedOrigins.has(destination.origin), "Installer redirected outside the approved release hosts");
      assert.ok(!destination.username && !destination.password && !destination.hash, "Installer redirect contains unsupported URL components");
      response = await fetch(destination, { signal: AbortSignal.timeout(30000), redirect: "manual" });
      if (![301, 302, 303, 307, 308].includes(response.status)) break;
      const location = response.headers.get("location");
      await response.body?.cancel();
      assert.ok(location, "Installer redirect is missing its destination");
      destination = new URL(location, destination);
    }
    assert.ok(response, "Installer response is missing");
    assert.equal(response.status, 200);
    assert.ok(/application\/(zip|octet-stream|x-zip-compressed)/.test(response.headers.get("content-type") ?? ""));
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.equal(bytes.byteLength, localAsset.byteLength, "Public installer size differs from the approved artifact");
    assert.equal(createHash("sha256").update(bytes).digest("hex"), createHash("sha256").update(localAsset).digest("hex"), "Public installer checksum differs from the approved artifact");
    process.stdout.write("PASS official installer delivery and SHA-256\n");
  } catch (error) {
    failures.push(`official installer: ${error instanceof Error ? error.message : "download failed"}`);
  }
}
for (const path of screenshots) {
  try {
    const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(15000), redirect: "error" });
    assert.equal(response.status, 200, `${path}: screenshot not delivered`);
    assert.ok(response.headers.get("content-type")?.startsWith("image/jpeg"), `${path}: expected JPEG`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.ok(bytes.byteLength > 1000, `${path}: screenshot is empty or incomplete`);
    assert.deepEqual([...bytes.subarray(0, 3)], [0xff, 0xd8, 0xff], `${path}: invalid JPEG`);
    process.stdout.write(`PASS screenshot ${path}\n`);
  } catch (error) {
    failures.push(`${path}: ${error instanceof Error ? error.message : "screenshot check failed"}`);
  }
}
try {
  for (const link of answerLinks) {
    const html = deliveredHtml.get(link.path);
    assert.ok(html, `${link.source}: answer destination was not delivered: ${link.path}`);
    const targets = [...html.matchAll(/<[a-z][^>]*\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.ok(targets.includes(link.id), `${link.source}: missing anchor ${link.path}#${link.id}`);
  }
  assert.ok(answerLinks.length > 0, "No answer-section links were delivered");
  process.stdout.write(`PASS answer-section navigation (${answerLinks.length} links)\n`);
} catch (error) {
  failures.push(error instanceof Error ? error.message : "answer-section navigation failed");
}
for (const path of ["/admin.md", "/buy.md", "/purchase-complete.md", "/api/markdown?path=/licences"]) {
  try {
    const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(15000), redirect: "error" });
    assert.equal(response.status, 404, `${path}: private/unknown Markdown must not be published`);
    process.stdout.write(`PASS excluded ${path}\n`);
  } catch (error) {
    failures.push(`${path}: ${error instanceof Error ? error.message : "request failed"}`);
  }
}
for (const document of documents) {
  try {
    // A warmed alternate representation must never turn the ordinary page into Markdown.
    const response = await fetch(new URL(document.path, origin), {
      headers: { Accept: "text/markdown" },
      signal: AbortSignal.timeout(15000), redirect: "error",
    });
    assert.equal(response.status, 200);
    assert.ok(response.headers.get("content-type")?.includes("text/html"));
    const markdown = await fetch(new URL(markdownPath(document.path), origin), { signal: AbortSignal.timeout(15000) });
    assert.equal(markdown.status, 200);
    const body = await markdown.text();
    for (const block of document.blocks) {
      if (block.kind === "paragraph" || block.kind === "heading") assert.ok(body.includes(block.text), `${document.path}: stale Markdown block`);
      if (block.kind === "list" || block.kind === "steps")
        for (const item of block.items) assert.ok(body.includes(item), `${document.path}: stale Markdown item`);
      if (block.kind === "table") {
        const html = deliveredHtml.get(document.path) ?? "";
        const escapeHTML = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
        assert.ok(html.includes(`<caption>${escapeHTML(block.caption)}</caption>`), `${document.path}: missing table caption`);
        for (const heading of block.headings)
          assert.ok(html.includes(`<th scope="col">${escapeHTML(heading)}</th>`), `${document.path}: missing column heading`);
        for (const [label, value] of block.rows) {
          assert.ok(html.includes(`<th scope="row">${escapeHTML(label)}</th><td>${escapeHTML(value)}</td>`), `${document.path}: stale facts`);
          assert.ok(body.includes(`| ${label} | ${value} |`), `${document.path}: stale Markdown facts`);
        }
      }
      if (block.kind === "image") {
        assert.ok(body.includes(`![${block.alt}](${new URL(block.src, canonicalOrigin).href})`), `${document.path}: missing Markdown screenshot`);
        assert.ok(body.includes(block.caption), `${document.path}: missing Markdown caption`);
        const html = deliveredHtml.get(document.path) ?? "";
        assert.ok(html.includes(`href="${block.src}"`), `${document.path}: full-size screenshot unavailable`);
        assert.ok(html.includes(`alt="${block.alt}"`), `${document.path}: missing screenshot description`);
      }
    }
    process.stdout.write(`PASS representation parity ${document.path}\n`);
  } catch (error) {
    failures.push(`${document.path}: ${error instanceof Error ? error.message : "representation check failed"}`);
  }
}
try {
  const forged = new URL("/purchase-complete", origin);
  forged.search = new URLSearchParams({
    status: "succeeded",
    payment_id: "pay_unverified_fixture",
    license_key: "unverified-return-fixture",
  }).toString();
  const response = await fetch(forged, { signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200);
  const content = await response.text();
  assert.match(content, /This page does not confirm a payment/);
  assert.ok(!content.includes("unverified-return-fixture"), "Return parameters must not be reflected");
  assert.ok(!content.includes("pay_unverified_fixture"), "Unverified payment IDs must not be reflected");
  assert.equal(response.headers.get("referrer-policy"), "no-referrer");
  process.stdout.write("PASS untrusted checkout-return parameters\n");
} catch (error) {
  failures.push(`checkout return: ${error instanceof Error ? error.message : "request failed"}`);
}
if (failures.length) {
  process.stderr.write(`${failures.join("\n")}\n`);
  process.exitCode = 1;
}
