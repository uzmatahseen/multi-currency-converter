const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 3000;

// Read JSON file
function getRates() {
  const data = fs.readFileSync("exchange_rates.json");
  return JSON.parse(data);
}

// 🔹 Get Exchange Rate
app.get("/rate", (req, res) => {
  const { from, to } = req.query;

  const rates = getRates();
  const rateObj = rates.find(r => r.from === from && r.to === to);

  if (!rateObj) {
    return res.status(404).json({ error: "Rate not found" });
  }

  res.json(rateObj);
});

// 🔹 Convert Currency
app.get("/convert", (req, res) => {
  const { from, to, amount } = req.query;

  const rates = getRates();
  const rateObj = rates.find(r => r.from === from && r.to === to);

  if (!rateObj) {
    return res.status(404).json({ error: "Rate not found" });
  }

  const convertedAmount = amount * rateObj.rate;

  res.json({
    from,
    to,
    amount,
    rate: rateObj.rate,
    convertedAmount: convertedAmount.toFixed(2)
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
