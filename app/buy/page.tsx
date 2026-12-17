import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { site, checkout, liveSales } from "@/lib/site";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: liveSales ? "Buy Kopy for Mac" : "Kopy purchase preview",
  description:
    liveSales ? "Get Kopy for Mac with a one-time personal licence." : "Kopy’s test checkout preview. No live sales or signed public download are available yet.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/buy" },
};
export default function Buy() {
  return (
    <main id="main" tabIndex={-1} className="buy-page wrap" data-checkout-mode={checkout.kind}>
      <div className="purchase-card">
        <Image src="/images/kopy-icon.png" alt="" width={76} height={76} />
        <p className="availability">
          <span />
          {liveSales ? "Kopy for macOS 14 and later" : "Prelaunch preview"}
        </p>
        <h1>
          A small purchase.
          <br />A useful little shelf.
        </h1>
        <p className="purchase-price">
          {site.price}
          <span>USD, once</span>
        </p>
        <p>
          Your {liveSales ? "" : "planned "}personal licence covers one active Mac. Move it by
          deactivating the old installation. No customer account or
          subscription.
        </p>
        <ul className="purchase-inclusions">
          <li>A non-expiring personal licence</li>
          <li>Receipt and licence key delivered by email</li>
          <li>Clipboard history kept on your Mac</li>
        </ul>
        {checkout.kind === "test" && <div className="test-notice">
          <strong>This is a test checkout.</strong>
          <p>
            Live purchasing and the signed public download are not available
            yet. Only use Dodo’s documented test payment details; do not enter a
            real card.
          </p>
        </div>}
        {checkout.kind !== "unavailable" ? (
          <a
            className="button button-primary"
            href={checkout.url.href}
            rel="noreferrer"
          >
            {checkout.kind === "live" ? "Buy Kopy — $2.99" : "Open test checkout"}
          </a>
        ) : (
          <p className="unavailable">
            Checkout is not available. No payment is being
            accepted.
          </p>
        )}
        <p className="purchase-fine">
          Your licence arrives by email after payment. Applicable taxes are
          shown at checkout. Review the{" "}
          <Link href="/terms">purchase terms</Link> and{" "}
          <Link href="/privacy">privacy policy</Link>.
        </p>
        <Link className="back-link" href="/">
          Back to Kopy
        </Link>
      </div>
      <aside className="purchase-aside">
        <h2>{liveSales ? "Your shelf is ready." : "Download comes next."}</h2>
        {checkout.kind === "live" ? <>
          <p>Download the ZIP, move Kopy to Applications and open it. Enter the licence from your purchase email to activate it.</p>
          <a className="button button-secondary" href={checkout.download.href} rel="noreferrer">Download Kopy for Mac</a>
          <p className="purchase-fine">For Apple silicon and Intel Macs running macOS 14 or later. A paid licence is required to use the app.</p>
        </> : <p>
          Public release is on hold while the final launch checks are completed.
          The official installer will appear here when downloads open.
        </p>}
        <h3>{liveSales ? "Already purchased?" : "Already testing a build?"}</h3>
        <p>
          Paste the {liveSales ? "" : "test "}licence from your purchase email into the activation
          screen.{!liveSales && " Test keys do not unlock a production release."}
        </p>
        <Link className="text-link" href="/support">
          Activation help
        </Link>
      </aside>
    </main>
  );
}
