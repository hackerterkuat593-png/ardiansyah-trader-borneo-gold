const { getExnessPrice } = require("../exness");

module.exports = async function exnessPrice(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ status: "METHOD_NOT_ALLOWED" });
    return;
  }

  const quote = await getExnessPrice();
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.status(quote.status === "UNAVAILABLE" ? 503 : 200).json(quote);
};
