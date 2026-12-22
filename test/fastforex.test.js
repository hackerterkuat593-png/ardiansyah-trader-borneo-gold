const test = require("node:test");
const assert = require("node:assert/strict");
const { fetchFastForexQuotes, normalizeFastForexRates } = require("../fastforex");

test("inverts USD-based EUR and GBP rates and keeps USDJPY direct", () => {
  const rates = normalizeFastForexRates({
    results: { EUR: 0.92, GBP: 0.78, JPY: 150 }
  });

  assert.equal(rates.EURUSD, 1 / 0.92);
  assert.equal(rates.GBPUSD, 1 / 0.78);
  assert.equal(rates.USDJPY, 150);
});

test("rejects incomplete or invalid FastForex responses", () => {
  assert.throws(() => normalizeFastForexRates({ results: { EUR: 0.92, GBP: 0.78 } }), /missing or invalid/);
  assert.throws(() => normalizeFastForexRates({ results: { EUR: 0, GBP: 1, JPY: 1 } }), /missing or invalid/);
});

test("requests the USD base rates without exposing the API key in returned data", async () => {
  let requestUrl;
  const result = await fetchFastForexQuotes("test-secret", async (url) => {
    requestUrl = new URL(url);
    return {
      ok: true,
      json: async () => ({
        results: { EUR: 0.8, GBP: 0.7, JPY: 145 },
        updated: "2026-12-22 14:00:00"
      })
    };
  });

  assert.equal(requestUrl.searchParams.get("from"), "USD");
  assert.equal(requestUrl.searchParams.get("to"), "EUR,GBP,JPY");
  assert.equal(requestUrl.searchParams.get("api_key"), "test-secret");
  assert.equal("XAUUSD" in result.rates, false);
  assert.equal(JSON.stringify(result).includes("test-secret"), false);
});

test("surfaces provider failures without returning upstream response details", async () => {
  await assert.rejects(
    fetchFastForexQuotes("test-secret", async () => ({ ok: false, status: 401 })),
    /status 401/
  );
});
