const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { fetchFastForexQuotes } = require("./fastforex");
const { fetchGoldPrice } = require("./goldapi");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 4173;
const PUBLIC_FILES = new Set([
  "index.html",
  "app.js",
  "styles.css",
  "manifest.webmanifest",
  "sw.js",
  "assets/brand-mark.svg"
]);
const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json; charset=utf-8"
};

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(body));
}

async function handleRequest(request, response) {
  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  if (url.pathname === "/api/gold-price") {
    if (request.method !== "GET") {
      response.setHeader("Allow", "GET");
      sendJson(response, 405, { error: "method_not_allowed" });
      return;
    }

    try {
      const quote = await fetchGoldPrice();
      sendJson(response, 200, { provider: "gold-api", ...quote });
    } catch {
      sendJson(response, 502, { provider: "gold-api", error: "upstream_unavailable" });
    }
    return;
  }

  if (url.pathname === "/api/quotes") {
    if (request.method !== "GET") {
      response.setHeader("Allow", "GET");
      sendJson(response, 405, { error: "method_not_allowed" });
      return;
    }

    const apiKey = process.env.FASTFOREX_API_KEY || process.env.NEXT_PUBLIC_FASTFOREX_API_KEY;
    if (!apiKey) {
      sendJson(response, 200, { configured: false, provider: "simulated", rates: {} });
      return;
    }

    try {
      const { rates, updatedAt } = await fetchFastForexQuotes(apiKey);
      sendJson(response, 200, { configured: true, provider: "fastforex", rates, updatedAt });
    } catch {
      sendJson(response, 502, { configured: true, provider: "fastforex", error: "upstream_unavailable" });
    }
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }

  const requestedPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const relativePath = path.posix.normalize(requestedPath).replace(/^\/+/, "");
  if (!PUBLIC_FILES.has(relativePath)) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  const filePath = path.join(ROOT, relativePath);
  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": MIME_TYPES[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff"
    });
    if (request.method === "HEAD") response.end();
    else fs.createReadStream(filePath).pipe(response);
  });
}

http.createServer((request, response) => {
  handleRequest(request, response).catch(() => sendJson(response, 500, { error: "internal_error" }));
}).listen(PORT, () => {
  console.log(`Ardiansyah Trader Borneo Gold listening on port ${PORT}`);
});
