const GOLD_PRICE_ENDPOINT = "https://api.gold-api.com/price/XAU";

async function fetchGoldPrice(fetchImpl = fetch) {
  const response = await fetchImpl(GOLD_PRICE_ENDPOINT, {
    signal: AbortSignal.timeout(8000),
    cache: "no-store"
  });
  if (!response.ok) throw new Error(`Gold API request failed with status ${response.status}.`);

  const payload = await response.json();
  const price = Number(payload?.price);
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error("Gold API returned a missing or invalid price.");
  }

  return {
    price,
    updatedAt: payload.updatedAt || new Date().toISOString()
  };
}

module.exports = { fetchGoldPrice };
