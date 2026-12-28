# Ardiansyah Trader Borneo — PWA prototype

Installable, mobile-first PWA served by a small Node.js server or Vercel Functions. Gold prices use Finnhub first and Twelve Data as a fallback; supported forex pairs use Twelve Data through the server-side `/api/market-prices` endpoint.

## Run locally with live prices

```sh
node server.js
```

Configure provider keys in the server environment or Vercel project settings:

- Finnhub: `FINNHUB_API_KEY` (also accepts `DELTA_API_KEY`; `DELTAAPISECRET` is recognized as a shared legacy alias if no explicit Finnhub key is set).
- Twelve Data: `DELTAAPISECRET` (preferred) or `TWELVEDATA_API_KEY`.

The backend also accepts the corresponding `VITE_`-prefixed names when they are set as server environment variables. This project is not a Vite app: never read these keys from browser code or expose them through `import.meta.env`, `NEXT_PUBLIC_*`, or another public build-time variable. The browser only requests `/api/market-prices`; credentials are never included in its response.

Gold is requested from Finnhub's `OANDA:XAU_USD` quote API first. When that request fails or returns no valid quote, the server falls back to Twelve Data's `XAU/USD` price endpoint. EURUSD, GBPUSD, and USDJPY use Twelve Data. Gold updates are limited to one upstream attempt per provider per server instance every 10 seconds; forex requests are cached for 60 seconds to conserve API credits. The browser polls the server route every 10 seconds with caching disabled.

If a provider returns a valid price, the UI shows `LIVE • REAL-TIME`; when the relevant API key is absent or invalid, it shows simulated pricing. On the common Friday-evening through Sunday-evening UTC market closure, the API reports `MARKET_CLOSED` and retains any previously received gold price. Unsupported instruments may still use demo prices; Binance-supported crypto quotes are a public USDT proxy.

The access-key landing page is a visual demo gate only: a non-empty value opens the dashboard locally, and no key is sent to or verified by a server. It is not authentication.

Use the browser's install action or the in-app install prompt. Installation and service-worker caching require HTTPS or localhost.

## Prototype boundaries

- Signal levels, auto-reversal, chart candles, news analysis, trade buttons, and the admin panel are local demonstrations. No orders are sent to a broker.
- The client-side admin PIN is a visual/demo gate, not authentication. Never use it to protect production admin operations; implement server-side authentication and authorization first.
- `assets/brand-mark.svg` is a compact vector interpretation of the supplied gold/crown/“LIVE” branding for the app icon and header. The original full-resolution artwork is not available as a project file; add that image asset if the exact artwork is required.

This prototype is for software demonstration only, not financial advice.
