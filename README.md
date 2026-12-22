# Ardiansyah Trader Borneo Gold — PWA prototype

Installable, mobile-first PWA served by a small Node.js server. Live XAUUSD spot prices use the public Gold API endpoint through `/api/gold-price`; supported non-gold forex quotes use `/api/quotes`.

## Run locally with live gold and forex quotes

```sh
node server.js
```

XAUUSD and XAUUSDm fetch the `price` field from `https://api.gold-api.com/price/XAU` every 8 seconds without an API key. Supported non-gold forex pairs can additionally use FastForex by exporting `FASTFOREX_API_KEY` before starting the server. `NEXT_PUBLIC_FASTFOREX_API_KEY` is also accepted for compatibility, but is never sent to the browser. Do not put either key in `app.js`, the manifest, or a public `.env` file.

Open `http://localhost:4173` in a browser. Gold and supported forex pairs poll their server endpoints every 8 seconds while the page is visible. EURUSD and GBPUSD are inverted from FastForex USD-base rates, while USDJPY uses its USD-base rate directly. The browser never caches API quotes.

Use the browser's install action or the in-app install prompt. Installation and service-worker caching require HTTPS or localhost.

## Prototype boundaries

- If the Gold API is unavailable, gold prices fall back to simulated ticks; without a configured, working FastForex key, non-gold forex prices do the same. Unsupported instruments such as indices remain simulated; Binance-supported crypto quotes may use Binance public data, where `USDT` is only a proxy for USD.
- Macro news figures and analysis remain illustrative demo data. Gold API and FastForex quotes are provider data and may be delayed or subject to provider terms and quotas.
- Signal levels, auto-reversal, chart candles, news analysis, trade buttons, and the admin panel are local demonstrations. No orders are sent to a broker.
- The client-side admin PIN is a visual/demo gate, not authentication. Never use it to protect production admin operations; implement server-side authentication and authorization first.
- `assets/brand-mark.svg` is a compact vector interpretation of the supplied gold/crown/“LIVE” branding for the app icon and header. The original full-resolution artwork is not available as a project file; add that image asset if the exact artwork is required.

This prototype is for software demonstration only, not financial advice.
