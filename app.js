const symbols = [
  { symbol: "XAUUSDm", name: "Gold / US Dollar", icon: "Au", price: 3200, digits: 2, pip: 0.01, spread: 0.32, goldPrice: true },
  { symbol: "XAUUSD", name: "Gold / US Dollar (Spot)", icon: "Au", price: 3200, digits: 2, pip: 0.01, spread: 0.32, goldPrice: true },
  { symbol: "BTCUSDm", name: "Bitcoin / US Dollar", icon: "₿", price: 68422.5, digits: 2, pip: 1, spread: 18.5, binance: "BTCUSDT" },
  { symbol: "BTCJPYm", name: "Bitcoin / Japanese Yen", icon: "₿", price: 10284600, digits: 0, pip: 1, spread: 2550, binance: "BTCJPY" },
  { symbol: "ETHUSDm", name: "Ethereum / US Dollar", icon: "Ξ", price: 3542.81, digits: 2, pip: 0.01, spread: 2.4, binance: "ETHUSDT" },
  { symbol: "BCHUSDm", name: "Bitcoin Cash / US Dollar", icon: "B", price: 433.26, digits: 2, pip: 0.01, spread: 0.48, binance: "BCHUSDT" },
  { symbol: "LTCUSDm", name: "Litecoin / US Dollar", icon: "Ł", price: 82.41, digits: 2, pip: 0.01, spread: 0.12, binance: "LTCUSDT" },
  { symbol: "XRPUSDm", name: "Ripple / US Dollar", icon: "X", price: 0.6241, digits: 4, pip: 0.0001, spread: 0.0012, binance: "XRPUSDT" },
  { symbol: "ADAUSDm", name: "Cardano / US Dollar", icon: "A", price: 0.4512, digits: 4, pip: 0.0001, spread: 0.0011, binance: "ADAUSDT" },
  { symbol: "BATUSDm", name: "Basic Attention Token / US Dollar", icon: "B", price: 0.2218, digits: 4, pip: 0.0001, spread: 0.0014, binance: "BATUSDT" },
  { symbol: "BNBUSDm", name: "Binance Coin / US Dollar", icon: "B", price: 589.75, digits: 2, pip: 0.01, spread: 0.42, binance: "BNBUSDT" },
  { symbol: "DOTUSDm", name: "Polkadot / US Dollar", icon: "●", price: 6.84, digits: 2, pip: 0.01, spread: 0.03, binance: "DOTUSDT" },
  { symbol: "EURUSDm", name: "Euro / US Dollar", icon: "€", price: 1.08428, digits: 5, pip: 0.0001, spread: 0.00018, fastForexPair: "EURUSD" },
  { symbol: "GBPUSDm", name: "British Pound / US Dollar", icon: "£", price: 1.2745, digits: 5, pip: 0.0001, spread: 0.0002, fastForexPair: "GBPUSD" },
  { symbol: "USDJPYm", name: "US Dollar / Japanese Yen", icon: "¥", price: 150.25, digits: 3, pip: 0.01, spread: 0.025, fastForexPair: "USDJPY" },
  { symbol: "US30m", name: "Dow Jones Industrial Average", icon: "30", price: 39128.4, digits: 1, pip: 1, spread: 2.2 }
];

const events = [
  { id: "nfp", name: "USD — Non-Farm Payrolls (NFP)", actual: "172K", consensus: "180K", previous: "228K", context: "NFP di bawah konsensus dapat menekan USD, tetapi reaksi pasar perlu dikonfirmasi oleh upah dan tingkat pengangguran." },
  { id: "cpi", name: "USD — Consumer Price Index (CPI m/m & y/y)", actual: "0.3% / 3.4%", consensus: "0.3% / 3.4%", previous: "0.4% / 3.5%", context: "Inflasi yang lebih tinggi dari konsensus berpotensi memperkuat USD melalui ekspektasi suku bunga; periksa komponen inti." },
  { id: "ppi", name: "USD — Producer Price Index (PPI m/m & y/y)", actual: "0.2% / 2.2%", consensus: "0.2% / 2.3%", previous: "0.5% / 2.2%", context: "PPI merupakan indikator tekanan harga di tingkat produsen dan dapat memengaruhi ekspektasi inflasi." },
  { id: "fomc", name: "USD — FOMC Rate Decision & Statement", actual: "5.50%", consensus: "5.50%", previous: "5.50%", context: "Pernyataan FOMC dan panduan suku bunga biasanya lebih penting daripada angka keputusan saja." },
  { id: "pce", name: "USD — Core PCE Price Index m/m", actual: "0.2%", consensus: "0.2%", previous: "0.3%", context: "Core PCE adalah ukuran inflasi yang diperhatikan Federal Reserve; konfirmasi tren diperlukan." },
  { id: "unemployment", name: "USD — Unemployment Rate", actual: "4.0%", consensus: "3.9%", previous: "3.9%", context: "Kenaikan pengangguran dapat mengubah ekspektasi kebijakan, namun data partisipasi tenaga kerja juga penting." },
  { id: "retail", name: "USD — Retail Sales m/m", actual: "0.1%", consensus: "0.3%", previous: "0.0%", context: "Penjualan ritel yang meleset dapat memberi sinyal perlambatan belanja; nilai ini hanya contoh." },
  { id: "ism", name: "USD — ISM Manufacturing & Services PMI", actual: "49.2 / 53.8", consensus: "49.8 / 52.0", previous: "48.7 / 53.4", context: "PMI di atas 50 menunjukkan ekspansi. Bandingkan manufaktur dan jasa sebelum menarik kesimpulan." },
  { id: "claims-gdp", name: "USD — Initial Jobless Claims & GDP q/q", actual: "215K / 1.6%", consensus: "220K / 1.5%", previous: "222K / 1.4%", context: "Klaim pengangguran mingguan dan GDP memberi konteks berbeda; hindari membaca satu rilis secara terpisah." }
];
const tradingViewSymbols = {
  XAUUSDm: "OANDA:XAUUSD",
  XAUUSD: "OANDA:XAUUSD",
  BTCUSDm: "BINANCE:BTCUSDT",
  BTCJPYm: "BINANCE:BTCJPY",
  ETHUSDm: "BINANCE:ETHUSDT",
  BCHUSDm: "BINANCE:BCHUSDT",
  LTCUSDm: "BINANCE:LTCUSDT",
  XRPUSDm: "BINANCE:XRPUSDT",
  ADAUSDm: "BINANCE:ADAUSDT",
  BATUSDm: "BINANCE:BATUSDT",
  BNBUSDm: "BINANCE:BNBUSDT",
  DOTUSDm: "BINANCE:DOTUSDT",
  EURUSDm: "OANDA:EURUSD",
  GBPUSDm: "OANDA:GBPUSD",
  USDJPYm: "OANDA:USDJPY",
  US30m: "TVC:DJI"
};
const tradingViewIntervals = { M1: "1", M5: "5", M30: "30", H1: "60", H4: "240", D1: "D", W1: "W", MN: "M" };

const state = {
  tab: "signal",
  mode: "SCALPING",
  selected: "XAUUSDm",
  direction: "BUY",
  entry: 3200,
  sl: 3196.5,
  targets: [3201.75, 3203.5, 3205.25],
  trigger: 3196.5,
  reversal: true,
  lastReversalAt: 0,
  reversalMessage: "",
  lot: 0.01,
  accountType: "Standard",
  lotMenuOpen: false,
  timeframe: "M5",
  search: "",
  selectedEvent: events[0].id,
  newsBuy: 52,
  capital: 500000,
  customCapital: "",
  installPrompt: null,
  binanceRetryAt: 0,
  fastForexStatus: "loading",
  fastForexUpdatedAt: null,
  fastForexError: false,
  fastForexInFlight: false,
  exnessPriceStatus: "loading",
  exnessPriceInFlight: false,
  signalReferenceSet: false,
  adminAuthenticated: false,
  adminPanelOpen: false,
  quoteActionSymbol: null,
  lastTick: Date.now(),
  countdown: 29 * 60 + 13,
  tickNumber: 0
};

const moneyIDR = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const getSymbol = (symbol = state.selected) => symbols.find((item) => item.symbol === symbol) || symbols[0];
const formatPrice = (value, item = getSymbol()) => Number(value).toLocaleString("en-US", {
  minimumFractionDigits: item.digits,
  maximumFractionDigits: item.digits
});
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const currentEvent = () => events.find((item) => item.id === state.selectedEvent) || events[0];
const view = (name) => document.getElementById(`view-${name}`);

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

function setTab(tab) {
  if (!document.getElementById("modal-backdrop").hidden) closeModal(false);
  state.tab = tab;
  document.querySelectorAll(".view").forEach((section) => {
    const active = section.id === `view-${tab}`;
    section.hidden = !active;
    section.classList.toggle("active", active);
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    const active = button.dataset.tab === tab;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  renderTab(tab);
}

function renderTab(tab) {
  if (tab === "signal") renderSignal();
  if (tab === "quotes") renderQuotes();
  if (tab === "chart") renderChart();
  if (tab === "news") renderNews();
  if (tab === "calc") renderCalc();
}

function renderSignal() {
  const item = getSymbol();
  const isLive = item.source === "exness" || item.source === "fastforex" || item.source === "binance";
  const gain = (item.price - state.entry) * (state.direction === "BUY" ? 1 : -1);
  const pips = gain / item.pip;
  const pnl = gain * 100 * state.lot * 16000;
  const endPrice = state.targets[2];
  const range = Math.max(Math.abs(endPrice - state.sl), item.pip * 15);
  const progress = state.direction === "BUY"
    ? (item.price - state.sl) / range
    : (state.sl - item.price) / range;
  const currentPosition = Math.max(0, Math.min(1, progress));
  const now = new Date();
  const issued = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit" }).format(now);
  const countdown = `${String(Math.floor(state.countdown / 60)).padStart(2, "0")}:${String(state.countdown % 60).padStart(2, "0")}`;
  const progressPercent = (currentPosition * 100).toFixed(1);
  const levelData = [
    { key: "ENTRY", value: state.entry, label: "entry-label", profit: "" },
    { key: "SL", value: state.sl, label: "sl-label", profit: `${state.direction === "BUY" ? "-" : "+"}${Math.round(Math.abs((state.entry - state.sl) / item.pip))} pips` },
    ...state.targets.map((value, index) => {
      const hit = state.direction === "BUY" ? item.price >= value : item.price <= value;
      return { key: `TP ${index + 1}`, value, label: "tp-label", profit: `${state.direction === "BUY" ? "+" : "-"}${Math.round(Math.abs((value - state.entry) / item.pip))} pips`, hit };
    })
  ];

  view("signal").innerHTML = `
    <h2 id="signal-title" class="sr-only">Live signal</h2>
    ${isLive || state.exnessPriceStatus === "live"
      ? `<div class="demo-banner live-data-banner"><strong>LIVE • REAL-TIME</strong><span>${item.source === "exness" ? "Harga bid/ask Exness · pembaruan setiap 2 detik." : item.source === "fastforex" ? "Harga FastForex · pembaruan setiap 8 detik." : item.source === "binance" ? "Harga Binance · USDT proxy." : "Harga XAUUSD Exness live; sumber harga aset lain tercantum per simbol."} Data pasar informatif, bukan rekomendasi trading.</span></div>`
      : state.exnessPriceStatus === "market-closed"
        ? '<div class="demo-banner"><strong>MARKET CLOSED</strong><span>Harga live Exness belum tersedia; menunggu sesi pasar berikutnya.</span></div>'
        : state.exnessPriceStatus === "stale"
          ? '<div class="demo-banner"><strong>STALE • EXNESS</strong><span>Harga terakhir tersimpan sedang ditampilkan; menunggu tick baru.</span></div>'
          : `<div class="demo-banner"><strong>MODE DEMO</strong><span>${state.exnessPriceStatus === "error" ? "Koneksi harga Exness belum tersedia; periksa konfigurasi server." : state.fastForexStatus === "error" ? "FastForex tidak tersedia; pasangan forex menggunakan simulasi." : "Harga simulasi untuk forex, emas, dan indeks; aset kripto dapat memakai ticker publik Binance (USDT proxy)."} Bukan rekomendasi trading.</span></div>`}
    <div class="card">
      <div class="signal-card-top"><span class="live-status"><i class="signal-pulse">◉</i> LIVE SIGNAL</span><div class="signal-status-actions"><button class="alerts-toggle" data-action="alerts" aria-label="Alerts ${localStorage.getItem("atb-alerts") === "on" ? "on" : "off"}">♧ <span>${localStorage.getItem("atb-alerts") === "on" ? "Alerts on" : "Alerts off"}</span></button><span class="pill green"><i class="live-dot"></i> ACTIVE</span></div></div>
      <div class="signal-toolbar">
        <div class="segmented" role="group" aria-label="Mode sinyal">
          <button data-mode="SCALPING" class="${state.mode === "SCALPING" ? "active" : ""}">SCALPING</button>
          <button data-mode="INTRADAY" class="${state.mode === "INTRADAY" ? "active" : ""}">INTRADAY</button>
        </div>
        <div class="countdown-card"><span>◷ &nbsp;Next<br>signal</span><strong>${countdown}</strong></div>
      </div>
      <div class="signal-asset">
        <div><h3 class="symbol-name">${escapeHTML(item.symbol.replace(/m$/, ""))}</h3><p class="symbol-desc">${escapeHTML(item.name)}</p><p class="issued-at">Issued ${issued} MYT/WITA <span>•</span> just now</p></div>
        <div class="direction-badge ${state.direction === "SELL" ? "sell" : ""}">${state.direction === "BUY" ? "↗ BUY" : "↘ SELL"}</div>
      </div>
      <div class="price-row">
        <div class="live-price-block"><span class="price-label">${item.source === "exness-stale" ? "STALE · EXNESS" : isLive ? "LIVE" : "LIVE • SIMULATED"}</span><strong class="live-price">${formatPrice(item.price)}</strong></div>
        <div class="floating-value ${pnl < 0 ? "negative" : ""}"><small>FLOATING</small><strong>${pips >= 0 ? "+" : ""}${pips.toFixed(1)} pips</strong><span class="tiny">${pnl >= 0 ? "+" : ""}${moneyIDR.format(pnl)} · ${state.lot.toFixed(2)} LOT</span></div>
      </div>
      <div class="progress-wrap">
        <div class="current-price-tag" style="left:${progressPercent}%">${formatPrice(item.price)}</div>
        <div class="level-track" style="--progress:${progressPercent}%">
          <i class="track-mark sl" style="left:0%"></i><i class="track-mark entry" style="left:22%"></i><i class="track-mark" style="left:48%"></i><i class="track-mark" style="left:73%"></i><i class="track-mark" style="left:100%"></i>
          <i class="track-current" style="left:${progressPercent}%"></i>
        </div>
        <div class="track-labels"><span class="sl-text">SL</span><span class="entry-text">EN</span><span>TP1</span><span>TP2</span><span>TP3</span></div>
      </div>
      <div class="levels-table">${levelData.map((level) => `
        <button class="level-row ${level.hit ? "hit" : ""}" data-copy="${level.value.toFixed(item.digits)}" aria-label="Salin ${level.key} ${formatPrice(level.value)} untuk MT5">
          <strong class="${level.label}">${level.key}${level.hit ? ' <span class="pill green">✓ HIT</span>' : ""}</strong>
          <span class="level-price">${formatPrice(level.value)}</span><span class="pnl">${level.profit}</span>
          <span class="copy-level" aria-hidden="true" title="Salin harga">▢</span>
        </button>`).join("")}</div>
      <p class="copy-hint">Tap a price to copy it for MT5</p>
    </div>
    <section class="before-enter">
      <h2>BEFORE YOU ENTER</h2>
      <button class="execution-step" data-goto="chart"><span class="step-number">01</span><span class="step-copy"><strong>Check the chart</strong><small>Confirm price is near the entry zone</small></span><span class="step-icon">♧</span></button>
      <button class="execution-step" data-goto="calc"><span class="step-number">02</span><span class="step-copy"><strong>Size your lot</strong><small>Risk Calculator — risk only what you can lose</small></span><span class="step-icon">▦</span></button>
    </section>
    <div class="card reversal-card">
      <div><span class="eyebrow-gold">REVERSAL TRIGGER PRICE</span><strong>${formatPrice(state.trigger)}</strong><p class="muted tiny">${state.direction === "BUY" ? "Batas bawah untuk membalik BUY → SELL" : "Batas atas untuk membalik SELL → BUY"}</p></div>
      <div><span class="pill ${state.reversal ? "green" : ""}">${state.reversal ? "ON" : "OFF"}</span><button class="switch ${state.reversal ? "on" : ""}" data-action="toggle-reversal" role="switch" aria-checked="${state.reversal}" aria-label="Auto-Reversal ${state.reversal ? "aktif" : "nonaktif"}"></button></div>
    </div>
    ${state.reversalMessage ? `<div class="reversal-alert">↻ ${escapeHTML(state.reversalMessage)}</div>` : ""}
    <div class="card install-card"><div class="install-icon">⌑</div><h3>Pasang aplikasi di ponsel Anda</h3><p>Tambahkan Ardiansyah Trader Borneo ke layar utama untuk akses cepat dan pengalaman layar penuh.</p><button class="button-primary" data-action="install">${state.installPrompt ? "↓ INSTAL APLIKASI" : "CARA INSTAL APLIKASI"}</button><p class="install-help hidden" id="install-help">Android: buka menu browser lalu pilih “Instal aplikasi” atau “Tambahkan ke layar utama”. iPhone: ketuk Bagikan → Tambahkan ke Layar Utama.</p></div>
  `;
}

function renderQuotes() {
  const filtered = symbols.filter((item) => `${item.symbol} ${item.name}`.toLowerCase().includes(state.search.toLowerCase()));
  const liveForexCount = symbols.filter((item) => item.source === "fastforex").length;
  const liveGoldCount = symbols.filter((item) => item.source === "exness").length;
  view("quotes").innerHTML = `
    <div class="section-heading"><div><p class="eyebrow-gold">MARKET WATCH</p><h2 id="quotes-title">Quotes</h2><p>Harga indikatif · Server ${new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date())} WITA</p></div><span class="pill gold">${symbols.length} SYMBOLS</span></div>
    ${liveForexCount || liveGoldCount
      ? `<div class="demo-banner live-data-banner"><strong>LIVE • REAL-TIME</strong><span>${liveGoldCount ? "Exness · harga bid/ask XAUUSD diperbarui tiap 2 detik. " : ""}${liveForexCount ? "FastForex · pasangan forex yang didukung diperbarui tiap 8 detik. " : ""}Aset lain memakai sumber yang tercantum per simbol.</span></div>`
      : state.exnessPriceStatus === "market-closed"
        ? '<div class="demo-banner"><strong>MARKET CLOSED</strong><span>Harga live Exness belum tersedia; menunggu sesi pasar berikutnya.</span></div>'
        : state.exnessPriceStatus === "stale"
          ? '<div class="demo-banner"><strong>STALE • EXNESS</strong><span>Harga terakhir tersimpan sedang ditampilkan; menunggu tick baru.</span></div>'
          : `<div class="demo-banner"><strong>DATA DEMO</strong><span>${state.exnessPriceStatus === "error" ? "Koneksi harga Exness belum tersedia; periksa konfigurasi server." : state.fastForexStatus === "error" ? "FastForex tidak tersedia; pasangan forex menggunakan simulasi." : "Pasangan forex masih simulasi."} Emas menggunakan simulasi hingga koneksi Exness tersedia; aset kripto yang didukung dapat memakai Binance public API (USDT proxy).</span></div>`}
    <input class="search-box" id="quote-search" type="search" placeholder="⌕  Cari simbol atau market…" value="${escapeHTML(state.search)}" aria-label="Cari market">
    <div class="market-list">${filtered.length ? filtered.map((item) => {
      const change = item.change || 0;
      const low = item.price - Math.max(item.spread * 5, item.price * .0008);
      const high = item.price + Math.max(item.spread * 5, item.price * .0008);
      const bid = item.bid ?? item.price - item.spread / 2;
      const ask = item.ask ?? item.price + item.spread / 2;
      return `<button class="market-row" data-market="${item.symbol}">
        <div class="market-meta"><span class="asset-icon">${escapeHTML(item.icon)}</span><div><div class="market-title">${escapeHTML(item.symbol)}</div><div class="market-desc">${escapeHTML(item.name)}</div><div class="market-change ${change < 0 ? "negative" : ""}">${change >= 0 ? "+" : ""}${change.toFixed(2)}% · ${item.spread.toFixed(item.digits > 3 ? 4 : 2)} spread</div></div></div>
        <div class="market-prices"><span><small>BID</small><b>${formatPrice(bid, item)}</b></span><span><small>ASK</small><b class="ask-price">${formatPrice(ask, item)}</b></span></div>
        <div class="market-subrow"><span>L ${formatPrice(item.low ?? low, item)} &nbsp; H ${formatPrice(item.high ?? high, item)}</span><span class="source-tag">${item.source === "exness" ? "EXNESS · LIVE" : item.source === "exness-stale" ? "EXNESS · STALE" : item.source === "fastforex" ? "FASTFOREX · LIVE" : item.source === "binance" ? "BINANCE / USDT" : "SIMULATED"}</span></div>
      </button>`;
    }).join("") : '<div class="empty-state">Tidak ada simbol yang cocok.</div>'}</div>
  `;
}

function renderChart() {
  const item = getSymbol();
  const bid = item.price - item.spread / 2;
  const ask = item.price + item.spread / 2;
  const lotChoices = [0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
  view("chart").innerHTML = `
    <div class="section-heading"><div><p class="eyebrow-gold">MANUAL EXECUTION · DEMO</p><h2 id="chart-title">Chart & Lot</h2><p>${escapeHTML(item.symbol)} · ${escapeHTML(item.name)}</p></div><span class="pill gold">NO BROKER LINK</span></div>
    <div class="demo-banner"><strong>SIMULASI</strong><span>Tombol BUY/SELL tidak mengirim order. Candle dan indikator di bawah adalah visual demo; bukan TradingView live.</span></div>
    <div class="card">
      <div class="trade-controls">
        <button class="trade-side" data-trade="SELL"><b>SELL</b><small data-live-side="SELL">${formatPrice(bid)}</small></button>
        <div class="lot-stepper"><button data-lot-step="-0.01" aria-label="Kurangi lot">−</button><input class="lot-value" id="lot-value" type="number" step="0.01" min="0.01" max="10" value="${state.lot.toFixed(2)}" aria-label="Ukuran lot"><button data-lot-step="0.01" aria-label="Tambah lot">+</button></div>
        <button class="trade-side buy" data-trade="BUY"><b>BUY</b><small data-live-side="BUY">${formatPrice(ask)}</small></button>
      </div>
      <div class="muted tiny" style="text-align:center;margin-top:8px">LOT MANUAL · ketuk angka untuk opsi lot · akun ${state.accountType}</div>
      ${state.lotMenuOpen ? `<div class="lot-menu">
        <div class="quick-add">${[0.01, 0.1, 0.5].map((step) => `<button data-lot-add="${step}">+${step.toFixed(step === .01 ? 2 : 1)}</button>`).join("")}</div>
        <div class="lot-grid">${lotChoices.map((lot) => `<button class="lot-choice ${state.lot === lot ? "active" : ""}" data-lot-choice="${lot}">${lot.toFixed(2)}</button>`).join("")}</div>
        <label class="form-label">Lot bebas (1.00–10.00)<input class="field" id="custom-lot" type="number" min="1" max="10" step=".01" placeholder="1.00 - 10.00"></label>
        <div class="lot-options"><label>Tipe akun<select class="field" id="account-type"><option ${state.accountType === "Standard" ? "selected" : ""}>Standard</option><option ${state.accountType === "Cent" ? "selected" : ""}>Cent</option></select></label><div class="metric"><span>Estimasi per pip¹</span><strong>${moneyIDR.format(item.pip * 100 * state.lot * 16000)}</strong></div></div>
        <p class="muted tiny">¹ Perkiraan demo; nilai pip dan margin sebenarnya bergantung pada simbol, broker, kurs konversi, dan tipe akun.</p>
      </div>` : ""}
    </div>
    <div class="timeframes" role="group" aria-label="Pilih timeframe">${["M1", "M5", "M30", "H1", "H4", "D1", "W1", "MN"].map((tf) => `<button class="timeframe ${state.timeframe === tf ? "active" : ""}" data-timeframe="${tf}">${tf}</button>`).join("")}</div>
    <div class="chart-frame">
      <div class="chart-toolbar"><strong>${escapeHTML(item.symbol)} · ${state.timeframe}</strong><span class="pill">TRADINGVIEW · ${tradingViewSymbols[item.symbol]}</span></div>
      <iframe class="tradingview-frame" title="Grafik TradingView ${escapeHTML(item.symbol)}" loading="lazy" referrerpolicy="no-referrer" src="https://www.tradingview.com/widgetembed/?symbol=${encodeURIComponent(tradingViewSymbols[item.symbol])}&interval=${tradingViewIntervals[state.timeframe]}&theme=dark&style=1&locale=id&timezone=Asia%2FMakassar&withdateranges=1&hideideas=1&saveimage=0&studies=Moving%20Average%40tv-basicstudies%2CMACD%40tv-basicstudies%2CRSI%40tv-basicstudies"></iframe>
      <div class="chart-indicators"><span>Indikator TradingView · MA / MACD / RSI</span><span>Market eksternal dapat berbeda dari broker.</span></div>
    </div>
    <details class="card"><summary class="muted tiny">Tampilkan overlay sinyal demo</summary><svg class="chart-canvas" viewBox="0 0 640 300" role="img" aria-label="Overlay sinyal demo untuk ${escapeHTML(item.symbol)}">${drawChart(item)}</svg></details>
    <div class="card"><div class="card-title"><h3>ORDER SIMULASI</h3><span class="pill">MT5 LEVELS</span></div><p class="muted tiny">Gunakan fitur salin level pada tab SIGNAL untuk menempelkan harga di terminal broker Anda. Tidak ada transaksi yang dijalankan aplikasi ini.</p></div>
  `;
}

function updateChartPrices() {
  const item = getSymbol();
  const sell = document.querySelector('[data-live-side="SELL"]');
  const buy = document.querySelector('[data-live-side="BUY"]');
  if (sell) sell.textContent = formatPrice(item.price - item.spread / 2, item);
  if (buy) buy.textContent = formatPrice(item.price + item.spread / 2, item);
}

function drawChart(item) {
  const candles = 36;
  const step = 640 / candles;
  let base = 214;
  let body = "";
  let maPoints = [];
  for (let index = 0; index < candles; index += 1) {
    const trend = Math.sin((index + state.tickNumber / 4) / 4) * 7 + (Math.random() - .48) * 20;
    const open = base;
    const close = Math.max(38, Math.min(260, base + trend));
    const high = Math.max(open, close) + Math.random() * 12 + 3;
    const low = Math.min(open, close) - Math.random() * 12 - 3;
    const x = index * step + step / 2;
    const positive = close < open;
    body += `<line x1="${x}" y1="${high}" x2="${x}" y2="${low}" stroke="${positive ? "#36d987" : "#fb6477"}" stroke-width="1"/><rect x="${x - 4.2}" y="${Math.min(open, close)}" width="8.4" height="${Math.max(3, Math.abs(close - open))}" rx="1" fill="${positive ? "#36d987" : "#fb6477"}"/>`;
    base = close;
    maPoints.push(`${x},${close + Math.sin(index / 4) * 3}`);
  }
  const priceLine = (y, label, color) => `<line x1="0" y1="${y}" x2="640" y2="${y}" stroke="${color}" stroke-dasharray="4 5" opacity=".8"/><text x="550" y="${y - 5}" fill="${color}" font-size="10">${label}</text>`;
  const currentY = Math.max(42, Math.min(260, 182 - Math.sin(state.tickNumber / 4) * 9));
  return `<defs><linearGradient id="chartBg" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#111820"/><stop offset="1" stop-color="#0b0d10"/></linearGradient></defs>
    <rect width="640" height="300" fill="url(#chartBg)"/>
    ${[60, 110, 160, 210, 260].map((y) => `<line x1="0" y1="${y}" x2="640" y2="${y}" stroke="#ffffff0c"/>`).join("")}
    ${[80, 180, 280, 380, 480].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="300" stroke="#ffffff0b"/>`).join("")}
    <g>${body}</g><polyline points="${maPoints.join(" ")}" fill="none" stroke="#f5c518" stroke-width="1.6" opacity=".75"/>
    ${priceLine(currentY, formatPrice(item.price, item), "#58a7ff")}
    <text x="13" y="22" fill="#969ba5" font-size="10">Demo chart · ${escapeHTML(state.timeframe)} · ${escapeHTML(item.symbol)}</text>
    <circle cx="256" cy="94" r="5" fill="#36d987"/><text x="268" y="98" fill="#36d987" font-size="10">BUY SINYAL · DEMO</text>
    <circle cx="428" cy="225" r="5" fill="#fb6477"/><text x="440" y="229" fill="#fb6477" font-size="10">SELL SINYAL · DEMO</text>`;
}

function renderNews() {
  const event = currentEvent();
  const buy = state.newsBuy;
  const sell = 100 - buy;
  view("news").innerHTML = `
    <div class="section-heading"><div><p class="eyebrow-gold">FUNDAMENTAL DESK</p><h2 id="news-title">NEWS PRO</h2><p>Sinkron waktu WITA · ${new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Makassar", dateStyle: "medium", timeStyle: "short" }).format(new Date())}</p></div><div><button class="button-quiet" data-action="refresh-news">↻ Perbarui</button><button class="button-quiet" data-action="copy-news">▢ Salin</button></div></div>
    <div class="demo-banner"><strong>CONTOH</strong><span>Angka aktual, konsensus, previous, metrik makro, dan analisis di halaman ini adalah data ilustrasi, bukan feed berita live.</span></div>
    <div class="card">
      <label class="form-label">Berita berdampak tinggi<select class="field news-select" id="event-select">${events.map((item) => `<option value="${item.id}" ${item.id === event.id ? "selected" : ""}>${escapeHTML(item.name)}</option>`).join("")}</select></label>
      <div class="decision" style="margin-top:13px">
        <div class="decision-head"><strong>NEUTRAL-WAIT</strong><span class="pill gold">LOW · 44%</span></div>
        <p class="muted tiny">KONFLUENSI SEARAH MODERAT · demo analisis, bukan rekomendasi</p>
        <div class="metric-grid"><div class="metric"><span>XAU/USD · demo</span><strong>${formatPrice(getSymbol("XAUUSDm").price, getSymbol("XAUUSDm"))}</strong></div><div class="metric"><span>DXY · demo</span><strong>104.18</strong></div><div class="metric"><span>US02Y · demo</span><strong>4.72%</strong></div><div class="metric"><span>Real 10Y · demo</span><strong>2.14%</strong></div></div>
        <div class="decision-copy"><p><b>${escapeHTML(event.name)}</b></p><p>Aktual: <b>${escapeHTML(event.actual)}</b> · Konsensus: <b>${escapeHTML(event.consensus)}</b> · Previous: <b>${escapeHTML(event.previous)}</b></p><p>${escapeHTML(event.context)} Nilai contoh ini tidak merepresentasikan rilis terbaru. Konfirmasi pada sumber resmi sebelum mengambil keputusan.</p></div>
      </div>
      <div class="technical-grid"><div class="tech-box"><span>VWAP / Pivot · demo</span><strong>2,360.40 / 2,358.90</strong></div><div class="tech-box"><span>+1σ Bullish · demo</span><strong>2,368.20</strong></div><div class="tech-box"><span>-1σ Bearish · demo</span><strong>2,351.60</strong></div><div class="tech-box"><span>XAU/USD Weight · demo</span><strong>0.62 · r = -0.41</strong></div></div>
    </div>
    <div class="card"><div class="card-title"><h3>RASIO GABUNGAN LIVE XAUUSD</h3><span class="pill">ILUSTRASI</span></div>
      <div class="ratio-bar"><div class="ratio-buy" style="width:${buy}%"></div></div>
      <div class="ratio-legend"><span style="color:var(--green)">BUY ${buy}%</span><span style="color:var(--red)">SELL ${sell}%</span></div>
      <p class="muted tiny">Bobot XAU 58% · Bobot USD 42% · data rasio demo</p>
      <details class="analysis-details"><summary>Detail 5-Faktor & Tick</summary><p>1. Arah USD/DXY: netral · 2. Imbal hasil: netral · 3. Momentum XAU: simulasi · 4. Volatilitas: simulasi · 5. Konfirmasi tick: demo. Bobot dan tick ini tidak menggunakan data pasar aktual.</p></details>
    </div>
  `;
}

function renderCalc() {
  const item = getSymbol();
  const riskPercent = 0.02;
  const stopDistance = Math.abs(state.entry - state.sl) || 3.5;
  const recommendedLot = Math.min(10, Math.max(.01, (state.capital * riskPercent) / (stopDistance * 100 * 16000)));
  const profitTarget = state.targets[2] || state.entry + 5.25;
  const estimatedProfit = Math.abs(profitTarget - state.entry) * 100 * state.lot * 16000;
  const calcCapital = state.customCapital ? Number(state.customCapital) : state.capital;
  view("calc").innerHTML = `
    <div class="section-heading"><div><p class="eyebrow-gold">RISK & ACCOUNT TOOLS</p><h2 id="calc-title">Calc & Menu</h2><p>Hitung estimasi dalam rupiah · lot sinkron dengan Chart</p></div><span class="pill gold">${state.lot.toFixed(2)} LOT</span></div>
    <div class="demo-banner"><strong>ESTIMASI</strong><span>Simulasi edukatif, bukan kalkulasi margin broker. Kurs USD/IDR dan spesifikasi kontrak dapat berubah.</span></div>
    <div class="card"><div class="card-title"><h3>KALKULATOR PROFIT & RISIKO</h3><span class="pill">IDR</span></div>
      <div class="calc-grid">${[250000, 500000, 1000000].map((amount) => `<button class="capital-choice ${state.capital === amount && !state.customCapital ? "active" : ""}" data-capital="${amount}">${moneyIDR.format(amount)}</button>`).join("")}</div>
      <label class="form-label" style="margin-top:10px">Modal custom<input class="field" id="custom-capital" type="number" min="0" placeholder="Contoh: 750000" value="${escapeHTML(state.customCapital)}"></label>
      <div class="calc-output"><span>Lot terpilih (Chart)</span><strong>${state.lot.toFixed(2)}</strong></div>
      <div class="calc-output"><span>Lot indikatif pada risiko 2%*</span><strong>${recommendedLot.toFixed(2)}</strong></div>
      <div class="calc-output"><span>Estimasi risiko sampai SL</span><strong>${moneyIDR.format(stopDistance * 100 * state.lot * 16000)}</strong></div>
      <div class="calc-output"><span>Estimasi target TP3 · ${escapeHTML(item.symbol)}</span><strong>${moneyIDR.format(estimatedProfit)}</strong></div>
      <p class="muted tiny">Modal terpilih: ${moneyIDR.format(calcCapital)} · *Bukan saran ukuran posisi; risiko aktual bergantung pada kontrak dan broker.</p>
      <button class="button-secondary full-width" data-goto="chart">Ubah lot manual</button>
    </div>
    <div class="card install-card"><div class="install-icon">⌑</div><h3>Instal aplikasi</h3><p>Gunakan menu browser untuk menambahkan PWA ke layar utama. Aplikasi dapat dibuka kembali saat offline dengan tampilan terakhir.</p><button class="button-primary" data-action="install">${state.installPrompt ? "↓ INSTAL APLIKASI" : "PANDUAN INSTALASI"}</button></div>
    <div class="card"><div class="card-title"><h3>ADMINISTRASI</h3><button class="button-quiet" data-action="admin">${state.adminAuthenticated ? "Buka Panel" : "Masuk Admin"}</button></div><p class="muted tiny">Panel prototipe menyimpan pengaturan lokal di browser ini. PIN client-side tidak mengamankan data produksi.</p></div>
    <p class="muted tiny" style="text-align:center">ARDIANSYAH TRADER BORNEO · PWA PROTOTIPE</p>
  `;
}

function setLot(value) {
  const lot = Number(value);
  if (!Number.isFinite(lot)) return;
  state.lot = Math.min(10, Math.max(.01, Math.round(lot * 100) / 100));
  if (state.tab === "chart") renderChart();
  if (state.tab === "calc") renderCalc();
  if (state.tab === "signal") renderSignal();
}

function setSignal(direction, entry = getSymbol().price, stopDistance = null, trigger = null) {
  const item = getSymbol();
  const distance = stopDistance || Math.max(item.price * 0.0015, item.pip * 20);
  state.direction = direction;
  state.entry = entry;
  state.sl = direction === "BUY" ? entry - distance : entry + distance;
  state.targets = [0.5, 1, 1.5].map((factor) => direction === "BUY" ? entry + distance * factor : entry - distance * factor);
  state.trigger = trigger ?? (direction === "BUY" ? entry - distance : entry + distance);
  state.signalReferenceSet = true;
}

function selectSymbol(symbol) {
  if (!symbols.some((item) => item.symbol === symbol)) return;
  state.selected = symbol;
  setSignal(state.direction);
  state.reversalMessage = "";
}

function maybeReverse() {
  if (!state.reversal) return;
  const breached = state.direction === "BUY" ? getSymbol().price <= state.trigger : getSymbol().price >= state.trigger;
  if (!breached || Date.now() - state.lastReversalAt < 4000) return;
  const nextDirection = state.direction === "BUY" ? "SELL" : "BUY";
  setSignal(nextDirection);
  state.lastReversalAt = Date.now();
  state.reversalMessage = `AUTO-REVERSAL: ${state.direction} aktif di ${formatPrice(getSymbol().price)} · DEMO`;
  if (localStorage.getItem("atb-alerts") === "on" && "Notification" in window && Notification.permission === "granted") {
    new Notification("Auto-Reversal · Demo", { body: state.reversalMessage, icon: "./assets/brand-mark.svg" });
  }
  showToast(state.reversalMessage);
}

function updatePrices() {
  if (document.getElementById("app-shell").hidden) return;
  state.tickNumber += 1;
  state.lastTick = Date.now();
  for (const item of symbols) {
    if (item.source === "exness" || item.source === "exness-stale" || item.source === "fastforex") {
      continue;
    } else if (item.binance && item.livePrice) {
      item.price = item.livePrice;
    } else {
      const volatility = item.price * (item.symbol === "XAUUSDm" ? .000025 : .00009);
      item.price += (Math.random() - .48) * volatility;
    }
    item.change = (Math.sin(state.tickNumber / 13 + symbols.indexOf(item)) * 0.7) + ((Math.random() - .5) * .1);
  }
  maybeReverse();
  const activeElement = document.activeElement;
  if (!document.getElementById("modal-backdrop").hidden || activeElement?.tagName === "INPUT" || activeElement?.tagName === "SELECT") return;
  if (state.tab === "signal" || state.tab === "quotes") renderTab(state.tab);
  if (state.tab === "chart") updateChartPrices();
}

function markFastForexFallback() {
  for (const item of symbols) {
    if (item.source !== "fastforex") continue;
    item.source = "simulated";
    delete item.livePrice;
    delete item.high;
    delete item.low;
    delete item.referencePrice;
  }
}

async function updateFastForexQuotes() {
  if (document.getElementById("app-shell").hidden || state.fastForexInFlight || document.visibilityState !== "visible") return;
  state.fastForexInFlight = true;
  try {
    const response = await fetch("/api/quotes", { cache: "no-store" });
    const payload = await response.json();
    if (!response.ok || !payload.configured || payload.provider !== "fastforex") {
      markFastForexFallback();
      state.fastForexStatus = payload.configured ? "error" : "unconfigured";
      state.fastForexError = Boolean(payload.configured);
      return;
    }

    const rates = payload.rates || {};
    for (const item of symbols) {
      if (!item.fastForexPair) continue;
      const price = Number(rates[item.fastForexPair]);
      if (!Number.isFinite(price) || price <= 0) throw new Error("Invalid FastForex quote.");
      const previous = item.price;
      item.price = price;
      item.livePrice = price;
      item.source = "fastforex";
      item.low = Math.min(item.low ?? price, price);
      item.high = Math.max(item.high ?? price, price);
      item.referencePrice ??= price;
      item.change = ((price - item.referencePrice) / item.referencePrice) * 100;
      item.tickChange = previous ? ((price - previous) / previous) * 100 : 0;
    }

    state.fastForexStatus = "live";
    state.fastForexError = false;
    state.fastForexUpdatedAt = payload.updatedAt || new Date().toISOString();
    const selected = getSymbol();
    if (selected.fastForexPair && !state.signalReferenceSet) setSignal(state.direction, selected.price);
    maybeReverse();
  } catch {
    markFastForexFallback();
    state.fastForexStatus = "error";
    state.fastForexError = true;
  } finally {
    state.fastForexInFlight = false;
    if (state.tab === "signal" || state.tab === "quotes") renderTab(state.tab);
    if (state.tab === "chart") updateChartPrices();
  }
}

async function updateExnessPrice() {
  if (document.getElementById("app-shell").hidden || state.exnessPriceInFlight || document.visibilityState !== "visible") return;
  state.exnessPriceInFlight = true;
  try {
    const response = await fetch("/api/exness-price", { cache: "no-store" });
    const payload = await response.json();
    if (payload.status === "MARKET_CLOSED" && !Number.isFinite(Number(payload.price))) {
      state.exnessPriceStatus = "market-closed";
      for (const item of symbols) {
        if (item.goldPrice && item.source === "exness") item.source = "exness-stale";
      }
      return;
    }
    const bid = Number(payload.bid);
    const ask = Number(payload.ask);
    const price = Number(payload.price) || (bid > 0 && ask > 0 ? (bid + ask) / 2 : NaN);
    if (!response.ok || !Number.isFinite(price) || price <= 0 || !["LIVE", "STALE", "MARKET_CLOSED"].includes(payload.status)) {
      throw new Error("Invalid Exness quote.");
    }
    for (const item of symbols) {
      if (!item.goldPrice) continue;
      const previous = item.price;
      item.price = price;
      item.livePrice = price;
      item.source = payload.status === "LIVE" ? "exness" : "exness-stale";
      item.bid = Number.isFinite(bid) && bid > 0 ? bid : price;
      item.ask = Number.isFinite(ask) && ask > 0 ? ask : price;
      item.low = Math.min(item.low ?? price, price);
      item.high = Math.max(item.high ?? price, price);
      item.referencePrice ??= price;
      item.change = ((price - item.referencePrice) / item.referencePrice) * 100;
      item.tickChange = previous ? ((price - previous) / previous) * 100 : 0;
    }

    state.exnessPriceStatus = payload.status === "LIVE" ? "live" : payload.status === "MARKET_CLOSED" ? "market-closed" : "stale";
    const selected = getSymbol();
    if (selected.goldPrice && !state.signalReferenceSet) setSignal(state.direction, selected.price);
    if (payload.status === "LIVE") maybeReverse();
  } catch {
    state.exnessPriceStatus = "error";
    for (const item of symbols) {
      if (item.goldPrice && item.source === "exness") item.source = "exness-stale";
    }
  } finally {
    state.exnessPriceInFlight = false;
    if (state.tab === "signal" || state.tab === "quotes") renderTab(state.tab);
    if (state.tab === "chart") updateChartPrices();
  }
}

async function updateBinanceQuotes() {
  if (document.getElementById("app-shell").hidden || Date.now() < state.binanceRetryAt) return;
  try {
    const response = await fetch("https://api.binance.com/api/v3/ticker/price", { cache: "no-store" });
    if (!response.ok) return;
    const tickers = await response.json();
    const prices = new Map(tickers.map((ticker) => [ticker.symbol, Number(ticker.price)]));
    for (const item of symbols) {
      if (item.binance && prices.has(item.binance)) {
        item.livePrice = prices.get(item.binance);
        item.price = item.livePrice;
        item.source = "binance";
      }
    }
    if (state.tab === "signal" || state.tab === "quotes") renderTab(state.tab);
    if (state.tab === "chart") updateChartPrices();
  } catch {
    state.binanceRetryAt = Date.now() + 60000;
  }
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    showToast(`Copied for MT5: ${value}`);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    showToast(copied ? `Copied for MT5: ${value}` : "Clipboard tidak tersedia di browser ini.");
  }
}

function openModal(content) {
  const backdrop = document.getElementById("modal-backdrop");
  state.modalTrigger = document.activeElement;
  document.getElementById("modal-card").innerHTML = content;
  backdrop.hidden = false;
  backdrop.classList.add("is-open");
  document.body.classList.add("modal-open");
  backdrop.querySelector(".modal-card").scrollTop = 0;
  backdrop.querySelector(".modal-card button")?.focus();
}

function closeModal(restoreFocus = true) {
  const backdrop = document.getElementById("modal-backdrop");
  backdrop.classList.remove("is-open");
  backdrop.hidden = true;
  document.body.classList.remove("modal-open");
  document.documentElement.classList.remove("modal-open");
  state.quoteActionSymbol = null;
  if (restoreFocus) state.modalTrigger?.focus?.();
}

function openMarketActions(symbol) {
  state.quoteActionSymbol = symbol;
  const item = getSymbol(symbol);
  openModal(`<div class="modal-head"><h3 id="modal-title">${escapeHTML(item.symbol)}</h3><button class="icon-button" data-action="close-modal" aria-label="Tutup">×</button></div>
    <p class="muted tiny">${escapeHTML(item.name)} · ${formatPrice(item.price, item)}</p>
    <div class="market-actions"><button data-market-action="chart">▥ Buka Chart</button><button data-market-action="signal">⌖ Lihat Sinyal</button><button data-market-action="copy">▢ Salin Harga</button></div>`);
}

function openAdminModal() {
  state.adminPanelOpen = true;
  if (!state.adminAuthenticated) {
    openModal(`<div class="modal-head"><h3 id="modal-title">Panel Admin · Demo</h3><button class="icon-button" data-action="close-modal" aria-label="Tutup">×</button></div>
      <div class="admin-locked"><span class="asset-icon" style="margin:auto">ATB</span><p>Masuk ke panel lokal. PIN ini hanya gate tampilan di perangkat Anda, bukan autentikasi aman.</p>
      <form id="admin-login"><label class="form-label">PIN admin<input class="field" id="admin-pin" type="password" autocomplete="current-password" placeholder="Masukkan PIN demo"></label><p class="muted tiny">PIN demo awal: <code>Ardinasyah12345</code></p><button class="button-primary full-width" style="margin-top:12px">Buka Panel</button><p class="install-help hidden" id="admin-error">PIN tidak cocok.</p></form></div>`);
    return;
  }
  const item = getSymbol();
  openModal(`<div class="modal-head"><h3 id="modal-title">Panel Admin Lokal</h3><button class="icon-button" data-action="close-modal" aria-label="Tutup">×</button></div>
    <div class="demo-banner"><strong>LOKAL</strong><span>Perubahan hanya tersimpan di browser ini. Jangan pakai PIN client-side untuk melindungi operasi produksi.</span></div>
    <form id="admin-form">
      <div class="admin-grid"><label class="form-label">Simbol<select class="field" id="admin-symbol">${symbols.map((entry) => `<option value="${entry.symbol}" ${entry.symbol === item.symbol ? "selected" : ""}>${entry.symbol}</option>`).join("")}</select></label>
      <label class="form-label">Arah<select class="field" id="admin-direction"><option ${state.direction === "BUY" ? "selected" : ""}>BUY</option><option ${state.direction === "SELL" ? "selected" : ""}>SELL</option></select></label>
      <label class="form-label">Entry<input class="field" id="admin-entry" type="number" step="any" value="${item.price.toFixed(item.digits)}"></label>
      <label class="form-label">SL<input class="field" id="admin-sl" type="number" step="any" value="${state.sl.toFixed(item.digits)}"></label>
      <label class="form-label">TP1<input class="field" id="admin-tp1" type="number" step="any" value="${state.targets[0].toFixed(item.digits)}"></label>
      <label class="form-label">TP2<input class="field" id="admin-tp2" type="number" step="any" value="${state.targets[1].toFixed(item.digits)}"></label>
      <label class="form-label">TP3<input class="field" id="admin-tp3" type="number" step="any" value="${state.targets[2].toFixed(item.digits)}"></label>
      <label class="form-label">Reversal trigger<input class="field" id="admin-trigger" type="number" step="any" value="${state.trigger.toFixed(item.digits)}"></label></div>
      <div class="admin-actions"><button class="button-primary">Terbitkan sinyal demo</button><button class="button-quiet" type="button" data-action="admin-logout">Keluar</button></div>
    </form>
    <form id="admin-news" style="margin-top:14px"><p class="eyebrow-gold">INPUT BERITA · DATA DEMO</p><div class="admin-grid"><label class="form-label">Jenis rilis<select class="field">${events.slice(0, 5).map((event) => `<option>${escapeHTML(event.name)}</option>`).join("")}</select></label><label class="form-label">Angka aktual<input class="field" id="admin-news-actual" placeholder="Masukkan rilis aktual"></label><label class="form-label">Konsensus<input class="field" placeholder="Konsensus"></label><label class="form-label">Previous<input class="field" placeholder="Nilai sebelumnya"></label></div><button class="button-secondary" style="margin-top:10px">Simpan lokal</button></form>`);
}

function installApp() {
  if (state.installPrompt) {
    state.installPrompt.prompt();
    state.installPrompt.userChoice.then((choice) => {
      if (choice.outcome === "accepted") showToast("Aplikasi ditambahkan ke perangkat.");
      state.installPrompt = null;
      renderTab(state.tab);
    });
  } else {
    const accessHelp = document.getElementById("access-install-help");
    if (!document.getElementById("access-screen").hidden && accessHelp) {
      accessHelp.hidden = !accessHelp.hidden;
      return;
    }
    const help = document.getElementById("install-help");
    if (help) help.classList.toggle("hidden");
    else showToast("Buka menu browser dan pilih “Instal aplikasi” atau “Tambahkan ke layar utama”.");
  }
}

function openDashboard() {
  sessionStorage.setItem("atb-access-demo", "open");
  document.getElementById("access-screen").hidden = true;
  document.getElementById("app-shell").hidden = false;
  renderTab(state.tab);
  updateFastForexQuotes();
  updateExnessPrice();
  updateBinanceQuotes();
}

function openAccessDemo() {
  const key = document.getElementById("access-key");
  if (!key.value.trim()) {
    key.focus();
    showToast("Masukkan kunci akses untuk membuka mode demo.");
    return;
  }
  key.value = "";
  showToast("Dashboard demo dibuka. Kunci belum diverifikasi server.");
  openDashboard();
}

function updateAlerts() {
  if (!("Notification" in window)) {
    showToast("Notifikasi tidak didukung browser ini.");
    return;
  }
  if (Notification.permission === "granted") {
    const enabled = localStorage.getItem("atb-alerts") !== "on";
    localStorage.setItem("atb-alerts", enabled ? "on" : "off");
    showToast(enabled ? "Notifikasi reversal diaktifkan." : "Alerts dinonaktifkan.");
    renderSignal();
    return;
  }
  Notification.requestPermission().then((permission) => {
    const enabled = permission === "granted";
    localStorage.setItem("atb-alerts", enabled ? "on" : "off");
    showToast(enabled ? "Notifikasi reversal diaktifkan." : "Izin notifikasi tidak diberikan.");
    renderSignal();
  });
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) {
    if (event.target.id === "lot-value") {
      state.lotMenuOpen = !state.lotMenuOpen;
      renderChart();
    }
    return;
  }
  if (target.dataset.tab) { setTab(target.dataset.tab); return; }
  if (target.dataset.goto) { setTab(target.dataset.goto); return; }
  if (target.dataset.mode) {
    state.mode = target.dataset.mode;
    state.countdown = state.mode === "SCALPING" ? 29 * 60 + 13 : 59 * 60 + 13;
    renderSignal();
    return;
  }
  if (target.dataset.copy) { copyText(target.dataset.copy); return; }
  if (target.dataset.action === "alerts") {
    updateAlerts();
    return;
  }
  if (target.dataset.action === "toggle-reversal") {
    state.reversal = !state.reversal;
    state.reversalMessage = "";
    renderSignal();
    return;
  }
  if (target.dataset.action === "install") { installApp(); return; }
  if (target.dataset.action === "toggle-access-key") {
    const key = document.getElementById("access-key");
    const reveal = key.type === "password";
    key.type = reveal ? "text" : "password";
    target.setAttribute("aria-label", reveal ? "Sembunyikan kunci akses" : "Tampilkan kunci akses");
    return;
  }
  if (target.dataset.action === "dismiss-install") {
    document.getElementById("access-install").hidden = true;
    return;
  }
  if (target.dataset.action === "forgot-access" || target.dataset.action === "get-access") {
    showToast("Hubungi administrator untuk mendapatkan kunci akses.");
    return;
  }
  if (target.dataset.action === "admin" || target.id === "profile-button") { openAdminModal(); return; }
  if (target.dataset.action === "close-modal") { closeModal(); return; }
  if (target.dataset.action === "admin-logout") {
    state.adminAuthenticated = false;
    closeModal();
    showToast("Anda keluar dari panel admin.");
    return;
  }
  if (target.dataset.market) { openMarketActions(target.dataset.market); return; }
  if (target.dataset.marketAction) {
    const symbol = state.quoteActionSymbol;
    if (target.dataset.marketAction === "copy") {
      copyText(formatPrice(getSymbol(symbol).price, getSymbol(symbol)));
      closeModal();
    } else {
      selectSymbol(symbol);
      closeModal();
      setTab(target.dataset.marketAction);
    }
    return;
  }
  if (target.dataset.lotStep) { setLot(state.lot + Number(target.dataset.lotStep)); return; }
  if (target.dataset.lotAdd) { setLot(state.lot + Number(target.dataset.lotAdd)); return; }
  if (target.dataset.lotChoice) { setLot(Number(target.dataset.lotChoice)); return; }
  if (target.dataset.timeframe) { state.timeframe = target.dataset.timeframe; renderChart(); return; }
  if (target.dataset.trade) {
    setSignal(target.dataset.trade);
    state.reversalMessage = "";
    showToast(`Order ${target.dataset.trade} simulasi · tidak dikirim ke broker.`);
    renderChart();
    return;
  }
  if (target.dataset.capital) {
    state.capital = Number(target.dataset.capital);
    state.customCapital = "";
    renderCalc();
    return;
  }
  if (target.dataset.action === "refresh-news") {
    state.newsBuy = Math.max(35, Math.min(65, state.newsBuy + (Math.random() > .5 ? 2 : -2)));
    renderNews();
    showToast("Rasio demo diperbarui; data rilis tetap contoh.");
    return;
  }
  if (target.dataset.action === "copy-news") {
    const event = currentEvent();
    copyText(`${event.name} | Aktual ${event.actual} | Konsensus ${event.consensus} | Previous ${event.previous}. Data demo.`);
    return;
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "quote-search") {
    state.search = event.target.value;
    const position = event.target.selectionStart;
    renderQuotes();
    const input = document.getElementById("quote-search");
    input.focus();
    input.setSelectionRange(position, position);
  }
  if (event.target.id === "lot-value") {
    const value = Number(event.target.value);
    if (Number.isFinite(value) && value >= .01 && value <= 10) state.lot = Math.round(value * 100) / 100;
  }
  if (event.target.id === "custom-lot") {
    const value = Number(event.target.value);
    if (value >= 1 && value <= 10) state.lot = Math.round(value * 100) / 100;
  }
  if (event.target.id === "custom-capital") {
    state.customCapital = event.target.value;
    if (state.tab === "calc") {
      const active = event.target;
      const start = active.selectionStart;
      renderCalc();
      const restored = document.getElementById("custom-capital");
      restored.focus();
      restored.setSelectionRange(start, start);
    }
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "event-select") {
    state.selectedEvent = event.target.value;
    renderNews();
  }
  if (event.target.id === "account-type") {
    state.accountType = event.target.value;
    renderChart();
  }
  if (event.target.id === "admin-symbol") {
    const item = getSymbol(event.target.value);
    const direction = document.getElementById("admin-direction").value;
    const distance = Math.max(item.price * 0.0015, item.pip * 20);
    const entry = item.price;
    document.getElementById("admin-entry").value = entry.toFixed(item.digits);
    document.getElementById("admin-sl").value = (direction === "BUY" ? entry - distance : entry + distance).toFixed(item.digits);
    [1, 2, 3].forEach((number) => {
      document.getElementById(`admin-tp${number}`).value = (direction === "BUY" ? entry + distance * number * .5 : entry - distance * number * .5).toFixed(item.digits);
    });
    document.getElementById("admin-trigger").value = (direction === "BUY" ? entry - distance : entry + distance).toFixed(item.digits);
  }
  if (event.target.id === "lot-value") setLot(event.target.value);
  if (event.target.id === "custom-lot") setLot(event.target.value);
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "access-form") {
    event.preventDefault();
    openAccessDemo();
    return;
  }
  if (event.target.id === "admin-login") {
    event.preventDefault();
    if (document.getElementById("admin-pin").value === "Ardinasyah12345") {
      state.adminAuthenticated = true;
      openAdminModal();
    } else {
      const error = document.getElementById("admin-error");
      error.classList.remove("hidden");
    }
  }
  if (event.target.id === "admin-form") {
    event.preventDefault();
    const symbol = document.getElementById("admin-symbol").value;
    state.selected = symbol;
    const entry = Number(document.getElementById("admin-entry").value);
    const sl = Number(document.getElementById("admin-sl").value);
    const targets = [1, 2, 3].map((number) => Number(document.getElementById(`admin-tp${number}`).value));
    const trigger = Number(document.getElementById("admin-trigger").value);
    if ([entry, sl, ...targets, trigger].some((value) => !Number.isFinite(value) || value <= 0)) {
      showToast("Semua level harus berupa angka positif.");
      return;
    }
    const direction = document.getElementById("admin-direction").value;
    const correctlyOrdered = direction === "BUY"
      ? sl < entry && entry < targets[0] && targets[0] < targets[1] && targets[1] < targets[2]
      : sl > entry && entry > targets[0] && targets[0] > targets[1] && targets[1] > targets[2];
    if (!correctlyOrdered) {
      showToast("Urutan level harus sesuai arah posisi.");
      return;
    }
    state.entry = entry;
    state.sl = sl;
    state.targets = targets;
    state.trigger = trigger;
    state.direction = document.getElementById("admin-direction").value;
    state.signalReferenceSet = true;
    state.reversalMessage = `Sinyal ${state.direction} diterbitkan manual · DEMO`;
    localStorage.setItem("atb-demo-signal", JSON.stringify({ symbol, direction: state.direction, entry, sl, targets, trigger }));
    closeModal();
    renderTab(state.tab);
    showToast("Sinyal demo diterbitkan secara lokal.");
  }
  if (event.target.id === "admin-news") {
    event.preventDefault();
    const actual = document.getElementById("admin-news-actual").value.trim();
    if (!actual) {
      showToast("Masukkan angka aktual terlebih dahulu.");
      return;
    }
    localStorage.setItem("atb-demo-news-actual", actual);
    showToast("Angka berita contoh disimpan di browser ini.");
  }
});

document.getElementById("modal-backdrop").addEventListener("click", (event) => {
  if (event.target.id === "modal-backdrop") closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !document.getElementById("modal-backdrop").hidden) closeModal();
});
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  state.installPrompt = event;
  renderTab(state.tab);
});
window.addEventListener("appinstalled", () => {
  state.installPrompt = null;
  showToast("Ardiansyah Trader Borneo berhasil dipasang.");
});

const savedSignal = localStorage.getItem("atb-demo-signal");
if (savedSignal) {
  try {
    const saved = JSON.parse(savedSignal);
    const savedSymbol = symbols.find((item) => item.symbol === saved.symbol);
    if (savedSymbol && Array.isArray(saved.targets) && saved.targets.length === 3) {
      state.selected = saved.symbol;
      state.direction = saved.direction === "SELL" ? "SELL" : "BUY";
      state.entry = Number(saved.entry);
      state.sl = Number(saved.sl);
      state.targets = saved.targets.map(Number);
      state.trigger = Number(saved.trigger);
      state.signalReferenceSet = true;
    }
  } catch {
    localStorage.removeItem("atb-demo-signal");
  }
}

closeModal(false);
renderTab("signal");
if (sessionStorage.getItem("atb-access-demo") === "open") {
  document.getElementById("access-screen").hidden = true;
  document.getElementById("app-shell").hidden = false;
  updateFastForexQuotes();
  updateExnessPrice();
  updateBinanceQuotes();
}
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  navigator.serviceWorker.register("./sw.js").catch(() => showToast("Mode offline belum aktif di browser ini."));
}
window.setInterval(updatePrices, 1600);
window.setInterval(() => {
  if (!document.getElementById("app-shell").hidden) updateBinanceQuotes();
}, 15000);
window.setInterval(() => {
  if (!document.getElementById("app-shell").hidden) updateFastForexQuotes();
}, 8000);
window.setInterval(() => {
  if (!document.getElementById("app-shell").hidden) updateExnessPrice();
}, 2000);
window.setInterval(() => {
  if (document.getElementById("app-shell").hidden) return;
  state.countdown = state.countdown <= 0 ? (state.mode === "SCALPING" ? 29 * 60 + 13 : 59 * 60 + 13) : state.countdown - 1;
  if (state.tab === "signal" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "SELECT") renderSignal();
}, 1000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    updateFastForexQuotes();
    updateExnessPrice();
    updateBinanceQuotes();
  }
});
updateFastForexQuotes();
updateExnessPrice();
updateBinanceQuotes();
