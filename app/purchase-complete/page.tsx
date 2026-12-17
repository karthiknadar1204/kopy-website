import Link from "next/link";
import type { Metadata } from "next";
import { checkout, liveSales } from "@/lib/site";
export const metadata: Metadata = {
  title: "Your receipt and licence",
  description:
    "Find your Kopy purchase receipt and licence email, download the Mac app and get activation help.",
  robots: { index: false, follow: false },
};
export default function PurchaseComplete() {
  return (
    <main id="main" tabIndex={-1} className="article wrap">
      <div className="article-heading">
        <p className="availability">
          <span />
          Your Kopy purchase
        </p>
        <h1>
          Check your receipt.
          <br />
          Your key comes by email.
        </h1>
        <p className="article-description">
          If your payment completed, your receipt and licence key will arrive
          by email. Download Kopy and enter your key to get started.
        </p>
      </div>
      <div className="prose">
        <h2>If your payment completed</h2>
        <p>
          Check the email address used at checkout, including your spam folder.
          Open Kopy, paste your licence key and choose Activate Kopy.
          {!liveSales && " Test keys work only in test builds."}
        </p>
        {checkout.kind === "live" && (
          <a className="button button-primary" href={checkout.download.href} rel="noreferrer">Download Kopy for Mac</a>
        )}
        <h2>If you cancelled, or the payment failed</h2>
        <p>
          Check your receipt and the status shown at checkout before paying
          again. This page does not confirm a payment or unlock Kopy.
        </p>
        <h2>Need help?</h2>
        <p>
          Contact support using the purchase email address. Do not include your
          full licence key or private clipboard contents in a public report.
        </p>
        <div className="related-links">
          <Link href="/support">
            <strong>Get activation help</strong>
            <span>Permissions, licences and troubleshooting.</span>
          </Link>
          <Link href="/">
            <strong>Back to Kopy</strong>
            <span>Explore the clipboard and file shelf.</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
