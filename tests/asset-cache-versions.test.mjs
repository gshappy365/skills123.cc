import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { checkAssetCache } from "../scripts/check-asset-cache.mjs";

const siteRoot = fileURLToPath(new URL("../site/", import.meta.url));

test("every site asset ?v= is the first 12 hex digits of that file's sha256", async () => {
  const failures = await checkAssetCache(siteRoot);
  assert.equal(failures.join("\n"), "");
});
