const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { getMarketPrices } = require("./marketdata");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 4173;
const PUBLIC_FILES = new Set([
  "index.html",
  "app.js",
  "styles.css",
  "logo-borneo.png",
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
  if (url.pathname === "/api/market-prices") {
    if (request.method !== "GET") {
      response.setHeader("Allow", "GET");
      sendJson(response, 405, { status: "METHOD_NOT_ALLOWED" });
      return;
    }
    sendJson(response, 200, await getMarketPrices());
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

  const filePath = relativePath === "logo-borneo.png"
    ? path.join(ROOT, "assets/brand-mark.svg")
    : path.join(ROOT, relativePath);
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
  console.log(`Ardiansyah Trader Borneo listening on port ${PORT}`);
});
