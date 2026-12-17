import assert from "node:assert/strict";
import { checkout, liveSales } from "../lib/site";
import { documents, documentMarkdown } from "../lib/content";
import { llmsIndex } from "../lib/discovery";
import { home } from "../lib/home";

const expected = process.env.CHECK_EXPECTED_MODE;
assert.equal(checkout.kind, expected);
const publicText = documents.flatMap((document) => [documentMarkdown(document, new URL("https://kopy.live"))]).join("\n");
assert.ok(publicText.includes(home.availability));
if (liveSales) {
  const support = documents.find((document) => document.path === "/support");
  assert.ok(support);
  const supportText = documentMarkdown(support, new URL("https://kopy.live"));
  assert.ok(!supportText.includes("once the installer is available"));
  assert.ok(!supportText.includes("when released"));
  assert.ok(!home.faqs[0].answer.includes("Not yet"));
  assert.ok(!llmsIndex().includes("Prelaunch preview"));
  assert.ok(publicText.includes("Live purchases and production activation use Dodo’s live environment"));
  assert.ok(!publicText.includes("Any refund policy will be displayed"));
} else {
  assert.ok(llmsIndex().includes("Prelaunch preview"));
}
process.stdout.write(`Verified ${expected} release facts and public content parity.\n`);
