const test = require("node:test");
const assert = require("node:assert/strict");
const {
  getApiKeys,
  getMarketPrices,
  isGoldMarketClosed,
  resetMarketDataCache
} = require("../marketdata");

const WEEKDAY = Date.parse("2026-12-28T12:00:00Z");

test("resolves server-only provider key aliases, including VITE-prefixed server values", () => {
  assert.deepEqual(getApiKeys({
    DELTA_API_KEY: "finnhub-key",
    TWELVEDATA_API_KEY: "twelve-key"
  }), { finnhub: "finnhub-key", twelveData: "twelve-key" });
  assert.deepEqual(getApiKeys({
    VITE_FINNHUB_API_KEY: "vite-finnhub-key",
    VITE_DELTAAPISECRET: "vite-twelve-key"
  }), { finnhub: "vite-finnhub-key", twelveData: "vite-twelve-key" });
});

test("uses Finnhub gold first and Twelve Data for supported forex pairs", async () => {
  resetMarketDataCache();
  const requested = [];
  const result = await getMarketPrices({
    env: { FINNHUB_API_KEY: "finnhub-secret", TWELVEDATA_API_KEY: "twelve-secret" },
    now: WEEKDAY,
    fetchImpl: async (url) => {
      const requestUrl = new URL(url);
      requested.push(requestUrl);
      if (requestUrl.hostname === "finnhub.io") {
        return { ok: true, json: async () => ({ c: 2333.45, t: 1798459200 }) };
      }
      const prices = { "EUR/USD": "1.0842", "GBP/USD": "1.2744", "USD/JPY": "150.12" };
      return { ok: true, json: async () => ({ price: prices[requestUrl.searchParams.get("symbol")] }) };
    }
  });

  assert.equal(result.status, "LIVE");
  assert.equal(result.source, "finnhub");
  assert.equal(result.gold.price, 2333.45);
  assert.equal(result.forex.EURUSDm.price, 1.0842);
  assert.equal(result.forex.GBPUSDm.price, 1.2744);
  assert.equal(result.forex.USDJPYm.price, 150.12);
  assert.equal(requested[0].searchParams.get("symbol"), "OANDA:XAU_USD");
  assert.equal(requested.some((url) => url.searchParams.get("apikey") === "twelve-secret"), true);
  assert.equal(JSON.stringify(result).includes("secret"), false);
});

test("falls back to Twelve Data when Finnhub fails or has no quote", async () => {
  resetMarketDataCache();
  const requested = [];
  const result = await getMarketPrices({
    env: { FINNHUB_API_KEY: "invalid-finnhub", DELTAAPISECRET: "twelve-secret" },
    now: WEEKDAY,
    fetchImpl: async (url) => {
      const requestUrl = new URL(url);
      requested.push(requestUrl);
      if (requestUrl.hostname === "finnhub.io") return { ok: false, status: 401 };
      return { ok: true, json: async () => ({ price: "2301.25" }) };
    }
  });

  assert.equal(result.status, "LIVE");
  assert.equal(result.source, "twelvedata");
  assert.equal(result.gold.price, 2301.25);
  assert.equal(requested.some((url) => url.searchParams.get("symbol") === "XAU/USD"), true);
});

test("reports simulated prices without configured keys and closed markets on weekends", async () => {
  resetMarketDataCache();
  let requests = 0;
  const fetchImpl = async () => {
    requests += 1;
    throw new Error("should not call providers");
  };
  const weekday = await getMarketPrices({ env: {}, now: WEEKDAY, fetchImpl });
  const weekend = await getMarketPrices({ env: {}, now: Date.parse("2026-12-26T12:00:00Z"), fetchImpl });

  assert.equal(weekday.status, "SIMULATED");
  assert.equal(weekend.status, "MARKET_CLOSED");
  assert.equal(requests, 0);
  assert.equal(isGoldMarketClosed(new Date("2026-12-27T21:59:00Z")), true);
  assert.equal(isGoldMarketClosed(new Date("2026-12-27T22:00:00Z")), false);
});

test("caches gold for 10 seconds and forex prices for 60 seconds", async () => {
  resetMarketDataCache();
  let requests = 0;
  const fetchImpl = async (url) => {
    requests += 1;
    const requestUrl = new URL(url);
    if (requestUrl.hostname === "finnhub.io") {
      return { ok: true, json: async () => ({ c: 2320, t: 1798459200 }) };
    }
    return { ok: true, json: async () => ({ price: "1.2" }) };
  };
  const env = { FINNHUB_API_KEY: "finnhub-key", TWELVEDATA_API_KEY: "twelve-key" };
  await getMarketPrices({ env, now: WEEKDAY, fetchImpl });
  assert.equal(requests, 4);
  await getMarketPrices({ env, now: WEEKDAY + 9_000, fetchImpl });
  assert.equal(requests, 4);
  await getMarketPrices({ env, now: WEEKDAY + 11_000, fetchImpl });
  assert.equal(requests, 5);
});
