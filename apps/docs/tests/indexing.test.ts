import { expect, test } from "vitest";

import { indexed } from "../indexing.mjs";

test("search engines are offered the guides and kept off the generated API pages", () => {
  expect(indexed("/")).toBe(true);
  expect(indexed("/guides/blocked/")).toBe(true);
  expect(indexed("/reference/serialization/")).toBe(true);
  expect(indexed("/api/overview/")).toBe(false);
  expect(indexed("/api/ddsketch/functions/logmapping/")).toBe(false);
  // Only the section, not every path that merely begins with the letters.
  expect(indexed("/apis-compared/")).toBe(true);
});
