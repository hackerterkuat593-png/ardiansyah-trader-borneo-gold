const FASTFOREX_ENDPOINT = "https://api.fastforex.io/fetch-multi";
const BASE_CURRENCY = "USD";
const QUOTE_CURRENCIES = ["XAU", "EUR", "GBP", "JPY"];

function normalizeFastForexRates(payload) {
  const results = payload?.results;
  const xauPerUsd = Number(results?.XAU);
  const eurPerUsd = Number(results?.EUR);
  const gbpPerUsd = Number(results?.GBP);
  const jpyPerUsd = Number(results?.JPY);

  if ([xauPerUsd, eurPerUsd, gbpPerUsd, jpyPerUsd].some((rate) => !Number.isFinite(rate) || rate <= 0)) {
    throw new Error("FastForex returned missing or invalid currency rates.");
  }

  return {
    XAUUSD: 1 / xauPerUsd,
    EURUSD: 1 / eurPerUsd,
    GBPUSD: 1 / gbpPerUsd,
    USDJPY: jpyPerUsd
  };
}

async function fetchFastForexQuotes(apiKey, fetchImpl = fetch) {
  if (!apiKey) throw new Error("FastForex API key is not configured.");

  const url = new URL(FASTFOREX_ENDPOINT);
  url.searchParams.set("from", BASE_CURRENCY);
  url.searchParams.set("to", QUOTE_CURRENCIES.join(","));
  url.searchParams.set("api_key", apiKey);

  const response = await fetchImpl(url, { signal: AbortSignal.timeout(8000), cache: "no-store" });
  if (!response.ok) throw new Error(`FastForex request failed with status ${response.status}.`);
  const payload = await response.json();

  return {
    rates: normalizeFastForexRates(payload),
    updatedAt: payload.updated || new Date().toISOString()
  };
}

module.exports = { fetchFastForexQuotes, normalizeFastForexRates };
