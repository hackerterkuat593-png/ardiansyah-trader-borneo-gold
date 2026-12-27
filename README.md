# Ardiansyah Trader Borneo Gold — PWA prototype

Installable, mobile-first PWA served by a small Node.js server or Vercel Functions. Live XAUUSD bid/ask prices use the server-side Exness Trader API through `/api/exness-price`; supported non-gold forex quotes can use `/api/quotes`.

## Run locally with live gold and forex quotes

```sh
node server.js
```

Configure these server-side environment variables in Vercel (or the local server environment):

- `EXNESS_API_KEY`: API key identifier.
- `EXNESS_API_SECRET`: Ed25519 private signing key in Exness 128-character hex or PKCS#8 PEM format.
- `EXNESS_DISCOVERY_BASE_URL`: Trader API Gateway hostname from Exness API Management DNS Hostnames.
- `EXNESS_ACCOUNT_ID`: trading account ID; defaults to `29000343362`.

The backend signs Gateway discovery and WebSocket tick requests with Ed25519, discovers the account Access Point, then subscribes to XAUUSD/XAUUSDm ticks. The browser polls `/api/exness-price` every 2 seconds and never receives Exness credentials. A warm serverless instance returns its last quote as `STALE` or `MARKET_CLOSED` if Exness is unavailable; a cold instance reports `MARKET_CLOSED` during the common weekend closure window, otherwise `UNAVAILABLE`.

Supported non-gold forex pairs can additionally use FastForex by exporting `FASTFOREX_API_KEY` before starting the server. Do not put API keys or signing secrets in `app.js`, the manifest, any `NEXT_PUBLIC_*` variable, or a public `.env` file.

Open `http://localhost:4173` in a browser. Gold quotes poll every 2 seconds; supported FastForex pairs poll every 8 seconds while the page is visible. EURUSD and GBPUSD are inverted from FastForex USD-base rates, while USDJPY uses its USD-base rate directly. The browser never caches API quotes.

The access-key landing page is a visual demo gate only: a non-empty value opens the dashboard locally, and no key is sent to or verified by a server. It is not authentication.

Use the browser's install action or the in-app install prompt. Installation and service-worker caching require HTTPS or localhost.

## Prototype boundaries

- If Exness is unavailable, the endpoint returns the last quote available in that serverless instance or an explicit market status; prices in other instruments fall back to simulation when their provider is unavailable. Unsupported instruments such as indices remain simulated; Binance-supported crypto quotes may use Binance public data, where `USDT` is only a proxy for USD.
- Macro news figures and analysis remain illustrative demo data. Exness and FastForex quotes are provider data and may be delayed or subject to provider terms and quotas.
- Signal levels, auto-reversal, chart candles, news analysis, trade buttons, and the admin panel are local demonstrations. No orders are sent to a broker.
- The client-side admin PIN is a visual/demo gate, not authentication. Never use it to protect production admin operations; implement server-side authentication and authorization first.
- `assets/brand-mark.svg` is a compact vector interpretation of the supplied gold/crown/“LIVE” branding for the app icon and header. The original full-resolution artwork is not available as a project file; add that image asset if the exact artwork is required.

This prototype is for software demonstration only, not financial advice.
