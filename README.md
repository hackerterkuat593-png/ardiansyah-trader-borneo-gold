# Ardiansyah Trader Borneo Gold — PWA prototype

Installable, mobile-first PWA served by a small Node.js server. The server keeps the FastForex API key out of browser code and exposes normalized currency quotes through `/api/quotes`.

## Run locally with live FastForex quotes

```sh
FASTFOREX_API_KEY=your_fastforex_key node server.js
```

Alternatively, export `FASTFOREX_API_KEY` in the server environment before starting `node server.js`. `NEXT_PUBLIC_FASTFOREX_API_KEY` is also accepted as a server environment variable for compatibility, but is never sent to the browser. Do not put either key in `app.js`, the manifest, or a public `.env` file.

Open `http://localhost:4173` in a browser. Gold and supported forex pairs poll `/api/quotes` every 8 seconds while the page is visible. `XAUUSD` / `XAUUSDm` use the inverse of FastForex's USD→XAU rate; EURUSD and GBPUSD are also inverted from USD-base rates, while USDJPY uses its USD-base rate directly. The browser never caches `/api/quotes`.

Use the browser's install action or the in-app install prompt. Installation and service-worker caching require HTTPS or localhost.

## Prototype boundaries

- Without a configured, working FastForex key, gold and forex prices fall back to simulated ticks and are visibly labeled as simulated. Unsupported instruments such as indices remain simulated; Binance-supported crypto quotes may use Binance public data, where `USDT` is only a proxy for USD.
- Macro news figures and analysis remain illustrative demo data. FastForex quotes are provider data and may be delayed or subject to provider terms and quotas.
- Signal levels, auto-reversal, chart candles, news analysis, trade buttons, and the admin panel are local demonstrations. No orders are sent to a broker.
- The client-side admin PIN is a visual/demo gate, not authentication. Never use it to protect production admin operations; implement server-side authentication and authorization first.
- `assets/brand-mark.svg` is a compact vector interpretation of the supplied gold/crown/“LIVE” branding for the app icon and header. The original full-resolution artwork is not available as a project file; add that image asset if the exact artwork is required.

This prototype is for software demonstration only, not financial advice.
