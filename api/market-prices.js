const { getMarketPrices } = require("../marketdata");

module.exports = async function marketPrices(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ status: "METHOD_NOT_ALLOWED" });
    return;
  }

  const result = await getMarketPrices();
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.status(200).json(result);
};
