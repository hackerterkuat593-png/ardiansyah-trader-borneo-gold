const TWELVE_DATA_BASE_URL = "https://api.twelvedata.com/price";
const FINNHUB_QUOTE_URL = "https://finnhub.io/api/v1/quote";
const FOREX_SYMBOLS = {
  EURUSDm: "EUR/USD",
  GBPUSDm: "GBP/USD",
  USDJPYm: "USD/JPY"
};
const GOLD_REFRESH_MS = 10_000;
const FOREX_REFRESH_MS = 60_000;

let goldCache = { expiresAt: 0, key: "", value: null };
let forexCache = { expiresAt: 0, key: "", value: null };

function getEnvValue(env, names) {
  for (const name of names) {
    const value = env[name]?.trim();
    if (value) return value;
  }
  return "";
}

function getApiKeys(env) {
  return {
    finnhub: getEnvValue(env, ["FINNHUB_API_KEY", "DELTA_API_KEY", "DELTAAPISECRET", "VITE_FINNHUB_API_KEY", "VITE_DELTA_API_KEY", "VITE_DELTAAPISECRET"]),
    twelveData: getEnvValue(env, ["DELTAAPISECRET", "TWELVEDATA_API_KEY", "VITE_DELTAAPISECRET", "VITE_TWELVEDATA_API_KEY"])
  };
}

function isGoldMarketClosed(date) {
  const day = date.getUTCDay();
  const hour = date.getUTCHours();
  return day === 6 || (day === 5 && hour >= 22) || (day === 0 && hour < 22);
}

async function fetchJson(url, fetchImpl) {
  const response = await fetchImpl(url, {
    headers: { "User-Agent": "ArdiansyahTraderBorneo/1.0" },
    cache: "no-store"
  });
  if (!response.ok) throw new Error(`Market data provider returned ${response.status}.`);
  const payload = await response.json();
  if (!payload || payload.status === "error" || payload.code) {
    throw new Error("Market data provider returned an invalid response.");
  }
  return payload;
}

async function fetchFinnhubGold(apiKey, fetchImpl) {
  const url = new URL(FINNHUB_QUOTE_URL);
  url.searchParams.set("symbol", "OANDA:XAU_USD");
  url.searchParams.set("token", apiKey);
  const payload = await fetchJson(url, fetchImpl);
  const price = Number(payload.c);
  if (!Number.isFinite(price) || price <= 0) throw new Error("Finnhub returned no current gold quote.");
  return { price, timestamp: Number(payload.t) > 0 ? new Date(Number(payload.t) * 1000).toISOString() : new Date().toISOString(), source: "finnhub" };
}

async function fetchTwelveDataPrice(apiKey, symbol, fetchImpl) {
  const url = new URL(TWELVE_DATA_BASE_URL);
  url.searchParams.set("symbol", symbol);
  url.searchParams.set("apikey", apiKey);
  const payload = await fetchJson(url, fetchImpl);
  const price = Number(payload.price);
  if (!Number.isFinite(price) || price <= 0) throw new Error("Twelve Data returned no valid price.");
  return { price, timestamp: new Date().toISOString(), source: "twelvedata" };
}

function asPriceRecord(quote) {
  return quote ? { ...quote } : null;
}

async function getGoldQuote(keys, fetchImpl, now) {
  const cacheKey = `${keys.finnhub}|${keys.twelveData}`;
  if (goldCache.key === cacheKey && goldCache.expiresAt > now && goldCache.value) return asPriceRecord(goldCache.value);

  let quote = null;
  if (keys.finnhub) {
    try {
      quote = await fetchFinnhubGold(keys.finnhub, fetchImpl);
    } catch {
      // Try the secondary provider if Finnhub is unavailable or rejects the key.
    }
  }
  if (!quote && keys.twelveData) {
    try {
      quote = await fetchTwelveDataPrice(keys.twelveData, "XAU/USD", fetchImpl);
    } catch {
      // The route reports an explicit fallback status when both providers fail.
    }
  }

  goldCache = { key: cacheKey, expiresAt: now + GOLD_REFRESH_MS, value: quote };
  return asPriceRecord(quote);
}

async function getForexQuotes(apiKey, fetchImpl, now) {
  if (!apiKey) return {};
  if (forexCache.key === apiKey && forexCache.expiresAt > now && forexCache.value) return { ...forexCache.value };

  const rates = {};
  await Promise.all(Object.entries(FOREX_SYMBOLS).map(async ([symbol, providerSymbol]) => {
    try {
      rates[symbol] = await fetchTwelveDataPrice(apiKey, providerSymbol, fetchImpl);
    } catch {
      // A single unsupported pair must not hide valid prices for other symbols.
    }
  }));
  forexCache = { key: apiKey, expiresAt: now + FOREX_REFRESH_MS, value: rates };
  return { ...rates };
}

async function getMarketPrices({ env = process.env, fetchImpl = fetch, now = Date.now() } = {}) {
  const keys = getApiKeys(env);
  const configured = Boolean(keys.finnhub || keys.twelveData);
  const closed = isGoldMarketClosed(new Date(now));
  if (closed) {
    return {
      configured,
      status: "MARKET_CLOSED",
      source: null,
      timestamp: new Date(now).toISOString(),
      gold: goldCache.value ? asPriceRecord(goldCache.value) : null,
      forex: {}
    };
  }

  const [gold, forex] = await Promise.all([
    getGoldQuote(keys, fetchImpl, now),
    getForexQuotes(keys.twelveData, fetchImpl, now)
  ]);
  return {
    configured,
    status: gold ? "LIVE" : "SIMULATED",
    source: gold?.source || null,
    timestamp: new Date(now).toISOString(),
    gold,
    forex
  };
}

function resetMarketDataCache() {
  goldCache = { expiresAt: 0, key: "", value: null };
  forexCache = { expiresAt: 0, key: "", value: null };
}

module.exports = {
  FOREX_SYMBOLS,
  getApiKeys,
  getMarketPrices,
  isGoldMarketClosed,
  resetMarketDataCache
};
