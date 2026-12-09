import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { siteOrigin } from "../lib/site";
import {
  documentAt,
  documentMarkdown,
  documents,
  markdownPath,
} from "../lib/content";

test("canonicals use a validated origin rather than an arbitrary path or credential-bearing URL", () => {
  assert.equal(siteOrigin(undefined).href, "https://kopy.live/");
  assert.equal(
    siteOrigin("https://kopy.example").href,
    "https://kopy.example/",
  );
  assert.equal(
    siteOrigin("http://localhost:3000").href,
    "http://localhost:3000/",
  );
  for (const value of [
    "https://user:pass@kopy.example",
    "http://kopy.example",
    "https://kopy.example/private",
    "https://kopy.example/?key=secret",
  ])
    assert.throws(() => siteOrigin(value));
});

test("the public document registry has unique routes and only links to existing local content", () => {
  assert.equal(
    new Set(documents.map((document) => document.path)).size,
    documents.length,
  );
  assert.equal(
    new Set(documents.map((document) => markdownPath(document.path))).size,
    documents.length,
  );
  for (const document of documents) {
    assert.ok(document.blocks.length > 0);
    assert.match(document.updated, /^\d{4}-\d{2}-\d{2}$/);
    const headingIds = document.blocks.flatMap((block) =>
      block.kind === "heading" && block.id ? [block.id] : [],
    );
    assert.equal(new Set(headingIds).size, headingIds.length, `${document.path}: duplicate answer anchor`);
    for (const id of headingIds) assert.match(id, /^[a-z][a-z0-9-]*$/);
    for (const block of document.blocks) {
      if (block.kind === "links")
        for (const link of block.links)
          if (link.href.startsWith("/")) {
            const url = new URL(link.href, "https://kopy.example");
            const target = documentAt(url.pathname);
            assert.ok(target, link.href);
            if (url.hash) assert.ok(
              target.blocks.some((entry) => entry.kind === "heading" && entry.id === url.hash.slice(1)),
              `${link.href}: answer section does not exist`,
            );
          }
    }
  }
  for (const privatePath of [
    "/api",
    "/admin",
    "/dashboard",
    "/buy",
    "/.env.local",
    "/licences",
    "/purchase-complete",
  ])
    assert.equal(documentAt(privatePath), undefined);
});

test("markdown is generated from every public document and keeps canonical HTML links", () => {
  const origin = new URL("https://kopy.example");
  for (const document of documents) {
    const markdown = documentMarkdown(document, origin);
    assert.ok(markdown.startsWith(`# ${document.title}\n`));
    assert.ok(
      markdown.includes(`Canonical: ${new URL(document.path, origin).href}`),
    );
    for (const block of document.blocks) {
      if (block.kind === "paragraph" || block.kind === "heading")
        assert.ok(markdown.includes(block.text));
      if (block.kind === "list" || block.kind === "steps")
        for (const item of block.items) assert.ok(markdown.includes(item));
      if (block.kind === "links")
        for (const link of block.links)
          assert.ok(markdown.includes(new URL(link.href, origin).href));
      if (block.kind === "table") {
        assert.ok(markdown.includes(block.caption));
        for (const row of [block.headings, ...block.rows])
          for (const cell of row) assert.ok(markdown.includes(cell));
      }
      if (block.kind === "image") {
        assert.ok(markdown.includes(`![${block.alt}](${new URL(block.src, origin).href})`));
        assert.ok(markdown.includes(block.caption));
      }
    }
  }
});

test("fact tables preserve cell boundaries in public Markdown", () => {
  const markdown = documentMarkdown({
    path: "/support", title: "Facts", description: "Compatibility", updated: "2026-12-09", category: "help",
    blocks: [{ kind: "table", caption: "Test facts", headings: ["Question", "Answer"], rows: [["Paste", "Copy | paste\nManual Command-V"]] }],
  }, new URL("https://kopy.example"));
  assert.ok(markdown.includes("| Question | Answer |\n| --- | --- |\n| Paste | Copy \\| paste<br>Manual Command-V |"));
});

test("guide screenshots have readable descriptions and are real public JPEG assets", async () => {
  for (const document of documents) {
    for (const block of document.blocks) {
      if (block.kind !== "image") continue;
      assert.ok(block.alt.trim().length > 0, `${block.src}: missing alternative text`);
      assert.ok(block.caption.trim().length > 0, `${block.src}: missing caption`);
      assert.ok(block.width > 0 && block.height > 0, `${block.src}: missing intrinsic size`);
      const bytes = await readFile(new URL(`../public${block.src}`, import.meta.url));
      assert.deepEqual([...bytes.subarray(0, 3)], [0xff, 0xd8, 0xff], `${block.src}: not a JPEG`);
    }
  }
});

test("the Markdown handler supports the original public rewrite URL and refuses unknown/private paths", async () => {
  const { GET } = await import("../app/api/markdown/route");
  for (const document of documents) {
    const response = GET(
      new Request(`https://kopy.example${markdownPath(document.path)}`),
    );
    assert.equal(response.status, 200);
    assert.ok((await response.text()).includes(`# ${document.title}`));
    assert.equal(
      response.headers.get("content-location"),
      new URL(document.path, siteOrigin(undefined)).href,
    );
    assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
  }
  assert.equal(GET(new Request("https://kopy.example/admin.md")).status, 404);
  assert.equal(
    GET(new Request("https://kopy.example/api/markdown?path=/.env.local"))
      .status,
    404,
  );
  const alias = await GET(
    new Request("https://kopy.example/privacy.md?path=/support"),
  ).text();
  assert.ok(alias.startsWith("# Kopy privacy policy"));
});
