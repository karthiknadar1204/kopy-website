import assert from "node:assert/strict";
import test from "node:test";
import { publicPageView } from "../lib/analytics";

const paths = ["/", "/guides/move-files-between-mac-apps", "/buy"];

test("public page views discard all query and fragment data before collection", () => {
  assert.deepEqual(
    publicPageView({ type: "pageview", url: "https://kopy.live/?email=private%40example.com&license_key=private#clipboard" }, paths),
    { type: "pageview", url: "https://kopy.live/" },
  );
  assert.deepEqual(
    publicPageView({ type: "pageview", url: "https://kopy.live/buy?ref=fixture" }, paths),
    { type: "pageview", url: "https://kopy.live/buy" },
  );
});

test("checkout returns, private paths, previews and custom events never enter analytics", () => {
  for (const url of [
    "https://kopy.live/purchase-complete?license_key=private",
    "https://kopy.live/admin/private-customer",
    "https://kopy.live/api/markdown?path=/licences",
    "https://preview.vercel.app/",
    "https://user:private@evil.example/",
    "not a URL",
  ]) assert.equal(publicPageView({ type: "pageview", url }, paths), null);
  assert.equal(publicPageView({ type: "event", url: "https://kopy.live/" }, paths), null);
});
