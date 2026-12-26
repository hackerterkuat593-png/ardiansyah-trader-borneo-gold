const {
  createHash,
  createPrivateKey,
  randomBytes,
  sign
} = require("node:crypto");
const https = require("node:https");

const DEFAULT_ACCOUNT_ID = "29000343362";
const USER_AGENT = "ArdiansyahTraderBorneoGold/1.0";
let accessPointCache;
let lastQuote;

function getPrivateKey(secret) {
  if (!secret) throw new Error("Exness signing key is not configured.");
  if (secret.includes("-----BEGIN")) return createPrivateKey(secret);
  if (/^[\da-f]{128}$/i.test(secret)) {
    const seed = Buffer.from(secret.slice(0, 64), "hex");
    const prefix = Buffer.from("302e020100300506032b657004220420", "hex");
    return createPrivateKey({ key: Buffer.concat([prefix, seed]), format: "der", type: "pkcs8" });
  }
  throw new Error("Exness signing key must be a PKCS#8 Ed25519 PEM or 128-character hex key.");
}

function base64url(value) {
  return Buffer.from(value).toString("base64url");
}

function createSignedHeaders({ apiKey, privateKey, method, path, body = "" }) {
  const timestamp = Date.now();
  const payload = Buffer.from(JSON.stringify({
    api_key: apiKey,
    idempotency_key: "",
    timestamp,
    sign_version: 1,
    method,
    path,
    body_hash: base64url(createHash("sha256").update(body).digest())
  }));
  return {
    "User-Agent": USER_AGENT,
    "EXN-API-KEY": apiKey,
    "EXN-IDEMPOTENCY-KEY": "",
    "EXN-TIMESTAMP": String(timestamp),
    "EXN-SIGN-VERSION": "1",
    "EXN-DATA": base64url(payload),
    "EXN-SIGN": base64url(sign(null, payload, privateKey))
  };
}

function requestUpgrade({ url, headers, onUpgrade, timeoutMs = 7000 }) {
  return new Promise((resolve, reject) => {
    const socketKey = randomBytes(16).toString("base64");
    const request = https.request(url, {
      method: "GET",
      headers: {
        ...headers,
        Connection: "Upgrade",
        Upgrade: "websocket",
        "Sec-WebSocket-Key": socketKey,
        "Sec-WebSocket-Version": "13"
      }
    });
    const timer = setTimeout(() => request.destroy(new Error("Exness WebSocket timed out.")), timeoutMs);
    request.once("upgrade", (response, socket, head) => {
      clearTimeout(timer);
      const expected = createHash("sha1")
        .update(`${socketKey}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`)
        .digest("base64");
      if (response.statusCode !== 101 || response.headers["sec-websocket-accept"] !== expected) {
        socket.destroy();
        reject(new Error("Exness WebSocket handshake failed."));
        return;
      }
      try {
        resolve(onUpgrade(socket, head));
      } catch (error) {
        socket.destroy();
        reject(error);
      }
    });
    request.once("response", (response) => {
      response.resume();
      clearTimeout(timer);
      reject(new Error(`Exness WebSocket returned HTTP ${response.statusCode}.`));
    });
    request.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    request.end();
  });
}

function encodeClientFrame(text, opcode = 0x1) {
  const payload = Buffer.from(text);
  const mask = randomBytes(4);
  let header;
  if (payload.length < 126) {
    header = Buffer.from([0x80 | opcode, 0x80 | payload.length]);
  } else {
    header = Buffer.alloc(4);
    header[0] = 0x80 | opcode;
    header[1] = 0x80 | 126;
    header.writeUInt16BE(payload.length, 2);
  }
  const masked = Buffer.from(payload);
  for (let i = 0; i < masked.length; i++) masked[i] ^= mask[i % 4];
  return Buffer.concat([header, mask, masked]);
}

function readTick({ socket, head, instruments }) {
  return new Promise((resolve, reject) => {
    let buffer = Buffer.alloc(0);
    let fragmented = [];
    let fragmentedOpcode = 0;
    const timer = setTimeout(() => finish(new Error("Exness did not send a market tick in time.")), 6000);

    function finish(error, tick) {
      clearTimeout(timer);
      socket.removeListener("data", onData);
      socket.removeListener("error", onError);
      socket.destroy();
      if (error) reject(error);
      else resolve(tick);
    }

    function processFrames() {
      while (buffer.length >= 2) {
        const first = buffer[0];
        const second = buffer[1];
        const opcode = first & 0x0f;
        const final = Boolean(first & 0x80);
        let length = second & 0x7f;
        let offset = 2;
        if (length === 126) {
          if (buffer.length < 4) return;
          length = buffer.readUInt16BE(2);
          offset = 4;
        } else if (length === 127) {
          if (buffer.length < 10) return;
          const wideLength = buffer.readBigUInt64BE(2);
          if (wideLength > 1_000_000n) return finish(new Error("Exness WebSocket frame is too large."));
          length = Number(wideLength);
          offset = 10;
        }
        const maskLength = second & 0x80 ? 4 : 0;
        if (buffer.length < offset + maskLength + length) return;
        let payload = Buffer.from(buffer.subarray(offset + maskLength, offset + maskLength + length));
        if (maskLength) {
          const mask = buffer.subarray(offset, offset + 4);
          for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i % 4];
        }
        buffer = buffer.subarray(offset + maskLength + length);

        if (opcode === 0x8) return finish(new Error("Exness closed the market-data stream."));
        if (opcode === 0x9) {
          socket.write(encodeClientFrame(payload, 0xA));
          continue;
        }
        if (opcode === 0x1 || opcode === 0x2) {
          fragmentedOpcode = opcode;
          fragmented = [payload];
        } else if (opcode === 0x0 && fragmentedOpcode) {
          fragmented.push(payload);
        } else {
          continue;
        }
        if (!final) continue;

        const message = Buffer.concat(fragmented).toString("utf8");
        fragmented = [];
        fragmentedOpcode = 0;
        let data;
        try {
          data = JSON.parse(message);
        } catch {
          return finish(new Error("Exness sent an invalid market-data message."));
        }
        if (data.error_message) return finish(new Error("Exness rejected the market-data subscription."));
        if (!instruments.includes(data.instrument)) continue;
        const bid = Number(data.bid);
        const ask = Number(data.ask);
        if (!Number.isFinite(bid) || bid <= 0 || !Number.isFinite(ask) || ask <= 0 || ask < bid) continue;
        return finish(null, {
          instrument: data.instrument,
          bid,
          ask,
          price: (bid + ask) / 2,
          timestamp: data.timestamp || new Date().toISOString()
        });
      }
    }

    function onData(chunk) {
      buffer = Buffer.concat([buffer, chunk]);
      processFrames();
    }

    function onError(error) {
      finish(error);
    }

    socket.on("data", onData);
    socket.once("error", onError);
    socket.write(encodeClientFrame(JSON.stringify({
      id: randomBytes(16).toString("hex"),
      subscribe: { event: "ticks", instruments }
    })));
    if (head.length) onData(head);
  });
}

async function getAccessPoint({ apiKey, privateKey, accountId, discoveryBaseUrl, fetchImpl = fetch }) {
  if (accessPointCache?.accountId === accountId && accessPointCache.discoveryBaseUrl === discoveryBaseUrl) {
    return accessPointCache.url;
  }
  if (!discoveryBaseUrl) throw new Error("Exness discovery host is not configured.");
  const url = new URL("/v1/trading/access-point", discoveryBaseUrl);
  if (url.protocol !== "https:") throw new Error("Exness discovery host must use HTTPS.");
  url.searchParams.set("account_id", accountId);
  const path = `${url.pathname}${url.search}`;
  const response = await fetchImpl(url, {
    method: "GET",
    headers: createSignedHeaders({ apiKey, privateKey, method: "GET", path }),
    signal: AbortSignal.timeout(6000),
    cache: "no-store",
    redirect: "error"
  });
  if (!response.ok) throw new Error(`Exness Access Point discovery failed with status ${response.status}.`);
  const payload = await response.json();
  const accessPoint = new URL(payload?.access_point);
  if (accessPoint.protocol !== "https:" || !accessPoint.hostname.endsWith(".exness.com")) {
    throw new Error("Exness returned an invalid Access Point host.");
  }
  accessPointCache = { accountId, discoveryBaseUrl, url: accessPoint.origin };
  return accessPoint.origin;
}

function isForexMarketClosed(date) {
  const day = date.getUTCDay();
  const hour = date.getUTCHours();
  return (day === 5 && hour >= 22) || day === 6 || (day === 0 && hour < 22);
}

async function fetchExnessQuote({
  apiKey,
  privateKey,
  accountId,
  discoveryBaseUrl,
  fetchImpl = fetch,
  WebSocketUpgrade = requestUpgrade
}) {
  const host = await getAccessPoint({ apiKey, privateKey, accountId, discoveryBaseUrl, fetchImpl });
  const path = `/v1/server-events/accounts/${encodeURIComponent(accountId)}/ws/ticks`;
  const url = new URL(path, host);
  const signedHeaders = createSignedHeaders({ apiKey, privateKey, method: "GET", path });
  const tick = await WebSocketUpgrade({
    url,
    headers: signedHeaders,
    onUpgrade: (socket, head) => readTick({ socket, head, instruments: ["XAUUSD", "XAUUSDm"] })
  });
  const quote = { ...tick, status: "LIVE" };
  lastQuote = quote;
  return quote;
}

async function getExnessPrice({
  env = process.env,
  fetchImpl = fetch,
  WebSocketUpgrade = requestUpgrade,
  now = new Date()
} = {}) {
  const accountId = env.EXNESS_ACCOUNT_ID || DEFAULT_ACCOUNT_ID;
  try {
    const quote = await fetchExnessQuote({
      apiKey: env.EXNESS_API_KEY,
      privateKey: getPrivateKey(env.EXNESS_API_SECRET),
      accountId,
      discoveryBaseUrl: env.EXNESS_DISCOVERY_BASE_URL,
      fetchImpl,
      WebSocketUpgrade
    });
    return { ...quote, status: "LIVE" };
  } catch {
    if (lastQuote) {
      return {
        ...lastQuote,
        status: isForexMarketClosed(now) ? "MARKET_CLOSED" : "STALE"
      };
    }
    return {
      ...(isForexMarketClosed(now) ? { status: "MARKET_CLOSED" } : { status: "UNAVAILABLE" }),
      timestamp: now.toISOString()
    };
  }
}

module.exports = {
  createSignedHeaders,
  getExnessPrice,
  getPrivateKey,
  isForexMarketClosed
};
