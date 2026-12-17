import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icon";
import { HeroDemo } from "@/components/hero-demo";
import { ComparisonSection } from "@/components/comparison-section";
import { FeatureVisual } from "@/components/feature-visual";
import { documentAt, features } from "@/lib/content";
import { helpTasks, home } from "@/lib/home";
import { absolute, checkout, liveSales, site } from "@/lib/site";

const document = documentAt("/");
export const metadata: Metadata = {
  title: { absolute: document?.title ?? "Kopy for Mac" },
  description: document?.description,
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
  openGraph: { title: document?.title, description: document?.description, url: "/" },
};

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": absolute("/#kopy-for-mac"),
    name: "Kopy",
    alternateName: "Kopy for Mac",
    creator: { "@type": "Person", name: site.maker },
    applicationCategory: "UtilitiesApplication",
    operatingSystem: site.minimumMacOS,
    description: document?.description,
    url: absolute("/"),
    sameAs: ["https://github.com/karthiknadar1204/kopy"],
    image: absolute("/images/kopy-history-light.png"),
  };
  return (
    <main id="main" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="hero-heading">
            <p className="availability">{home.availability}</p>
            <h1>
              {home.title[0]}
              <br />
              {home.title[1]}
            </h1>
          </div>
          <div className="hero-summary">
            <p className="hero-description">{home.description}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/buy">
                {liveSales ? "Buy Kopy" : "Explore Kopy"} <span>{site.price}</span>
              </Link>
              <a className="button button-secondary" href="#see-kopy">
                See the real app
              </a>
            </div>
            {checkout.kind === "live" && (
              <a className="text-link" href={checkout.download.href}>
                Download for Mac
              </a>
            )}
            <p className="hero-note">{home.note}</p>
            <div className="hero-shortcut">
              <div
                className="shortcut"
                aria-label="Default shortcut Control Option V"
              >
                <kbd>⌃</kbd>
                <kbd>⌥</kbd>
                <kbd>V</kbd>
              </div>
              <span>{home.shortcutCaption}</span>
            </div>
          </div>
        </div>
        <HeroDemo />
      </section>

      <section className="features wrap section-space" id="features">
        <div className="section-intro">
          <div>
            <p className="section-label">{home.featuresLabel}</p>
            <h2>
              {home.featuresTitle[0]}
              <br />
              {home.featuresTitle[1]}
            </h2>
          </div>
          <p>{home.featuresIntroduction}</p>
        </div>
        <div className="feature-list">
          {features.map((feature) => (
            <article className="feature" key={feature.title}>
              <FeatureVisual kind={feature.symbol} />
              <div className="feature-copy">
                <div className="feature-icon">
                  <Icon name={feature.symbol} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                {feature.guide && (
                  <Link className="text-link" href={feature.guide.href}>
                    {feature.guide.label}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="workflow-section wrap" id="see-kopy">
        <div className="workflow">
          <div className="workflow-copy">
            <p className="section-label">{home.workflowLabel}</p>
            <h2>
              {home.workflowTitle[0]}
              <br />
              {home.workflowTitle[1]}
            </h2>
            <ol>
              {home.workflowSteps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
            <Link
              className="text-link"
              href="/guides/move-files-between-mac-apps"
            >
              Read the file shelf guide
            </Link>
          </div>
          <figure className="detail-preview">
            <Image
              src="/images/kopy-preview-dark.png"
              alt="Kopy’s dark preview and file stack interface, rendered with sample files."
              width={2560}
              height={1600}
              sizes="(max-width: 800px) 100vw, 750px"
            />
            <figcaption>{home.detailCaption}</figcaption>
          </figure>
        </div>
        <details className="full-view">
          <summary>See the full light interface</summary>
          <Image
            src="/images/kopy-history-light.png"
            alt="The full light interface showing Kopy’s shelf and welcome tour with sample content."
            width={2560}
            height={1600}
            sizes="(max-width: 1200px) 100vw, 1160px"
          />
        </details>
      </section>

      <ComparisonSection />

      <section className="privacy-section wrap">
        <div className="privacy-symbol">
          <Icon name="lock" size={30} />
        </div>
        <div>
          <h2>{home.privacyTitle.join(" ")}</h2>
          <p>{home.privacy}</p>
          <Link className="text-link" href="/privacy">
            Read the privacy policy
          </Link>
        </div>
      </section>

      <section className="task-help wrap section-space" aria-labelledby="task-help-title">
        <div className="task-help-heading">
          <p className="section-label">Small task. Clear next step.</p>
          <h2 id="task-help-title">{helpTasks.title}</h2>
          <p>{helpTasks.introduction}</p>
        </div>
        <div className="related-links task-help-links">
          {helpTasks.items.map((task) => (
            <Link key={task.href} href={task.href}>
              <strong>{task.label}</strong>
              <span>{task.description}</span>
              <span className="task-help-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="faq wrap section-space">
        <div>
          <p className="section-label">{home.faqLabel}</p>
          <h2>{home.faqTitle}</h2>
        </div>
        <div className="faq-items">
          {home.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="closing wrap">
        <div className="closing-brand">
          <Image src="/images/kopy-icon.png" alt="" width={64} height={64} />
          <span>Kopy for Mac</span>
        </div>
        <h2>{home.closingTitle}</h2>
        <p>{home.closing}</p>
        <Link className="button button-primary" href="/buy">
          {liveSales ? "Buy Kopy" : "Explore Kopy"} <span>{site.price}</span>
        </Link>
        <span className="closing-note">
          {liveSales ? "Pay once. One active Mac. No subscription." : "Planned one-time purchase. Coming soon."}
        </span>
      </section>
    </main>
  );
}
