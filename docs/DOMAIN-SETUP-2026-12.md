# Kopy custom domain

Configured and verified 6 December 2026. Canonical website: https://kopy.live . The site remains a noindex prelaunch preview; this is not an app release or an indexing launch.

Update 8 December 2026: the [full test payment and refund flow](PAYMENT-VERIFICATION-2026-12-08.md) now passes on this domain, closing the historical successful-refund gate listed below.

## Hosting and DNS

Hostinger registration is active and registrant email verification is complete. Nameservers remain `cosmos.dns-parking.com` and `nova.dns-parking.com`; no hosting purchase, transfer or nameserver migration was needed.

Both domains belong to Vercel project `kopy-website` (`prj_POVBDcOJ62QPPIuIzwcYFeXgLITh`). Vercel reports both domains verified and their DNS configurations valid.

| Name | Type | Value | TTL |
| --- | --- | --- | --- |
| `@` | A | `216.198.79.1`, `64.29.17.1` | 300 |
| `www` | CNAME | `46072b7566b2868d.vercel-dns-017.com.` | 300 |

The apex previously pointed to Hostinger parking at `2.57.91.91`. The existing MX, SPF TXT and DMARC TXT records were preserved and read back after the update. The existing `www` record already matched Vercel's recommendation. Google and Cloudflare public DNS both returned the new apex addresses. No conflicting AAAA or restrictive CAA record was found.

Vercel has issued certificates for both `kopy.live` and `www.kopy.live`. Validated HTTPS requests to both published apex addresses succeeded without disabling certificate validation. HTTP redirects to HTTPS. `www` returns a permanent 308 redirect to the apex and preserves the path and query string.

## Website, app and monitoring

- `SITE_URL=https://kopy.live` is set in Vercel production, preview and development. `SITE_INDEXABLE=false` is unchanged.
- Shared site configuration drives canonical HTML, social metadata, sitemap and public Markdown/discovery links.
- The daily public-site check now defaults to `https://kopy.live`; manual workflow input can select another origin.
- Native privacy, support and purchase links and prepared Store metadata URLs use the new domain. These source updates do not sign or distribute a new app.
- Dodo stays in TEST mode. Its existing public product link now includes `redirect_url=https://kopy.live/purchase-complete`, following Dodo's static-payment-link contract. The deployed `/buy` page exposes that exact return address. No purchase or refund was repeated in this domain migration, and query parameters never establish entitlement.
- The previous `kopy-website.vercel.app` address remains usable with canonicals pointing to `kopy.live`. Other deployment previews remain available and noindex.

## Verification

- `SITE_URL=https://kopy.live pnpm check`: lint, typecheck, 19 tests and production build passed.
- Native `swift test`: passed (32 core and 64 app tests); Swift's normal build sandbox required execution outside the restricted shell sandbox.
- [Website CI](https://github.com/karthiknadar1204/kopy-website/actions/runs/47637841981) passed for `e55dc12`. Vercel's Git deployment reached READY and included both domain aliases.
- [Hosted public-site check](https://github.com/karthiknadar1204/kopy-website/actions/runs/47638083546) passed against `https://kopy.live`: all 24 HTML, Markdown, discovery, purchase-information, return and share-image routes. This checks live canonicals, sitemap membership, content types, internal destinations and deliberate noindex.
- Chrome successfully opened the custom-domain homepage and purchase page. The test-checkout destination uses the new return address.
- The local shell resolver continued returning stale lookup failures while Chrome, public DNS, direct certificate-validated HTTPS and the independent GitHub runner succeeded. No local DNS/network settings were changed.

## Separate release work still pending

Google Search Console and Bing ownership, GumCLI's reporting grant/property selection, sitemap submission and the decision to allow indexing remain separate work. Apple membership/signing/notarization/submission, the signed installer, live payments and the previously blocked complete test-refund flow remain pending. Failure-email receipt is not established by a successful monitor run.

Connecting this domain does not create a Google customer login, a visitor analytics system or a mailbox. Kopy still uses its existing public support email.
