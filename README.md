# Ardiansyah Trader Borneo Gold — PWA prototype

Static, installable mobile-first PWA. Serve this directory over HTTPS (or localhost) to test installation and offline caching.

## Run locally

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173` in a browser. Use the browser's install action or the in-app install prompt. The service worker requires HTTPS or localhost.

## Prototype boundaries

- Prices and macroeconomic figures are demo data. Binance's public ticker may update supported crypto quotes; all other instruments remain simulated. `USDT` is only a proxy for USD.
- Signal levels, auto-reversal, chart candles, news analysis, trade buttons, and the admin panel are local demonstrations. No orders are sent to a broker.
- The client-side admin PIN is a visual/demo gate, not authentication. Never use it to protect production admin operations; implement server-side authentication and authorization first.
- Do not put FastForex or other private API keys in this static app. A production integration needs a server-side proxy, provider terms review, and verified market data.
- The generated SVG mark is a temporary brand stand-in; replace it with the supplied original logo asset when available.

This prototype is for software demonstration only, not financial advice.
