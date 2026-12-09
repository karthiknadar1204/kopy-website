import Link from "next/link";
import Image from "next/image";
import type { ContentBlock, PublicDocument } from "@/lib/content";
import { markdownPath } from "@/lib/content";

export function Content({ blocks }: { blocks: ContentBlock[] }) {
  return blocks.map((block, index) => {
    switch (block.kind) {
      case "paragraph":
        return <p key={index}>{block.text}</p>;
      case "heading":
        return <h2 key={index} id={block.id}>{block.text}</h2>;
      case "table":
        return (
          <table key={index} className="guide-table">
            <caption>{block.caption}</caption>
            <thead><tr>{block.headings.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
            <tbody>{block.rows.map(([label, value]) => (
              <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
            ))}</tbody>
          </table>
        );
      case "image":
        return (
          <figure key={block.src} className={`guide-figure${block.height > block.width ? " guide-figure-portrait" : ""}`}>
            <a href={block.src} target="_blank" rel="noopener" aria-label={`Open full-size screenshot: ${block.alt}`}>
              <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes={block.height > block.width ? "(max-width: 480px) 92vw, 440px" : "(max-width: 800px) 92vw, 720px"} />
            </a>
            <figcaption>{block.caption} Select the image to open it at full size.</figcaption>
          </figure>
        );
      case "list":
        return (
          <ul key={index}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      case "steps":
        return (
          <ol key={index}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        );
      case "links":
        return (
          <div className="related-links" key={index}>
            {block.links.map((link) => (
              <Link key={link.href} href={link.href}>
                <strong>{link.label}</strong>
                <span>{link.description}</span>
              </Link>
            ))}
          </div>
        );
      default: {
        const exhaustive: never = block;
        return exhaustive;
      }
    }
  });
}

export function DocumentPage({ document }: { document: PublicDocument }) {
  return (
    <main id="main" tabIndex={-1} className="article wrap">
      <div className="article-heading">
        <Link
          className="back-link"
          href={
            document.category === "guide" && document.path !== "/guides"
              ? "/guides"
              : "/"
          }
        >
          {document.category === "guide" && document.path !== "/guides"
            ? "All guides"
            : "Kopy home"}
        </Link>
        <h1>{document.title}</h1>
        <p className="article-description">{document.description}</p>
        <div className="article-meta">
          <time dateTime={document.updated}>
            Updated {new Intl.DateTimeFormat("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
              timeZone: "UTC",
            }).format(new Date(`${document.updated}T00:00:00Z`))}
          </time>
          <a href={markdownPath(document.path)}>Read as Markdown</a>
        </div>
      </div>
      <div className="prose">
        <Content blocks={document.blocks} />
      </div>
    </main>
  );
}
