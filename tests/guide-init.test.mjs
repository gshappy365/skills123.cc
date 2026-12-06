import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { guideInitFailures } from "../scripts/check-guide-init.mjs";

const guides = path.join(fileURLToPath(new URL("../site/", import.meta.url)), "guides");

test("guide pages do not call sync() after X.init(document)", async () => {
  const failures = await guideInitFailures(guides);
  assert.equal(failures.join("\n"), "");
});
