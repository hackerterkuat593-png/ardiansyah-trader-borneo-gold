const test = require("node:test");
const assert = require("node:assert/strict");
const { fetchGoldPrice } = require("../goldapi");

test("fetches the public XAU price and parses its price field", async () => {
  let requestUrl;
  const result = await fetchGoldPrice(async (url, options) => {
    requestUrl = url;
    assert.equal(options.cache, "no-store");
    return {
      ok: true,
      json: async () => ({ price: 2650.75, updatedAt: "2026-12-22T17:00:00Z" })
    };
  });

  assert.equal(requestUrl, "https://api.gold-api.com/price/XAU");
  assert.deepEqual(result, { price: 2650.75, updatedAt: "2026-12-22T17:00:00Z" });
});

test("rejects failed responses and missing or invalid prices", async () => {
  await assert.rejects(
    fetchGoldPrice(async () => ({ ok: false, status: 503 })),
    /status 503/
  );
  await assert.rejects(
    fetchGoldPrice(async () => ({ ok: true, json: async () => ({ price: 0 }) })),
    /missing or invalid/
  );
});
