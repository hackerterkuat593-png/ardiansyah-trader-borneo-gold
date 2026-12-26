const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { createHash, createPublicKey, verify } = require("node:crypto");
const {
  createSignedHeaders,
  getExnessPrice,
  getPrivateKey,
  isForexMarketClosed
} = require("../exness");

test("signs GET request metadata using the Exness Ed25519 headers", () => {
  const seed = Buffer.alloc(32, 7);
  const privateKey = getPrivateKey(seed.toString("hex").repeat(2));
  const headers = createSignedHeaders({
    apiKey: "test-key",
    privateKey,
    method: "GET",
    path: "/v1/test?account_id=123"
  });
  const payloadBytes = Buffer.from(headers["EXN-DATA"], "base64url");
  const payload = JSON.parse(payloadBytes);

  assert.equal(payload.api_key, "test-key");
  assert.equal(payload.idempotency_key, "");
  assert.equal(payload.method, "GET");
  assert.equal(payload.path, "/v1/test?account_id=123");
  assert.equal(payload.body_hash, "47DEQpj8HBSa-_TImW-5JCeuQeRkm5NMpJWZG3hSuFU");
  assert.equal(headers["EXN-TIMESTAMP"], String(payload.timestamp));
  assert.equal(headers["EXN-SIGN-VERSION"], "1");
  assert.equal(
    verify(null, payloadBytes, createPublicKey(privateKey), Buffer.from(headers["EXN-SIGN"], "base64url")),
    true
  );
});

test("classifies the common Friday-through-Sunday forex closure window", () => {
  assert.equal(isForexMarketClosed(new Date("2026-12-25T22:00:00Z")), true);
  assert.equal(isForexMarketClosed(new Date("2026-12-26T12:00:00Z")), true);
  assert.equal(isForexMarketClosed(new Date("2026-12-27T21:59:00Z")), true);
  assert.equal(isForexMarketClosed(new Date("2026-12-27T22:00:00Z")), false);
  assert.equal(isForexMarketClosed(new Date("2026-12-28T12:00:00Z")), false);
});

test("returns Market Closed without a quote if the Exness service is unreachable on a weekend", async () => {
  const result = await getExnessPrice({
    env: {},
    now: new Date("2026-12-26T12:00:00Z")
  });
  assert.deepEqual(result, {
    status: "MARKET_CLOSED",
    timestamp: "2026-12-26T12:00:00.000Z"
  });
});

test("discovers the account host and returns the signed Exness WebSocket tick", async () => {
  const seed = Buffer.alloc(32, 9);
  const secret = seed.toString("hex").repeat(2);
  let discoveryRequest;
  const result = await getExnessPrice({
    env: {
      EXNESS_API_KEY: "test-key",
      EXNESS_API_SECRET: secret,
      EXNESS_ACCOUNT_ID: "123456",
      EXNESS_DISCOVERY_BASE_URL: "https://gateway.exness.com"
    },
    fetchImpl: async (url, options) => {
      discoveryRequest = { url: new URL(url), options };
      return {
        ok: true,
        json: async () => ({ access_point: "https://ap-123.exness.com", account_id: "123456" })
      };
    },
    WebSocketUpgrade: async ({ url, headers, onUpgrade }) => {
      assert.equal(url.href, "https://ap-123.exness.com/v1/server-events/accounts/123456/ws/ticks");
      assert.equal(headers["EXN-API-KEY"], "test-key");
      const socket = new EventEmitter();
      socket.write = () => true;
      socket.destroy = () => {};
      const tickPromise = onUpgrade(socket, Buffer.alloc(0));
      const message = Buffer.from(JSON.stringify({
        instrument: "XAUUSD",
        bid: 2650.2,
        ask: 2650.4,
        timestamp: "2026-12-28T12:00:00Z"
      }));
      const frame = Buffer.concat([Buffer.from([0x81, message.length]), message]);
      setImmediate(() => socket.emit("data", frame));
      return tickPromise;
    },
    now: new Date("2026-12-28T12:00:00Z")
  });

  assert.equal(discoveryRequest.url.href, "https://gateway.exness.com/v1/trading/access-point?account_id=123456");
  assert.equal(discoveryRequest.options.redirect, "error");
  assert.equal(result.price, 2650.3);
  assert.equal(result.bid, 2650.2);
  assert.equal(result.ask, 2650.4);
  assert.equal(result.instrument, "XAUUSD");
  assert.equal(result.status, "LIVE");
});
