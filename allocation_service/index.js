const express = require("express");
const app = express();
const PORT = 3000; // different from Rate Service (3001)

// Allocation Service
app.get("/allocation", (req, res) => {
  const company = req.query.company || "Unknown";

  // epoch time (milliseconds since Jan 1, 1970)
  const time = Date.now();

  // random value between 10 and 100
  const value = Math.floor(Math.random() * (100 - 10 + 1)) + 10;

  res.json({
    company: company,
    time: time,
    value: value
  });
});

app.get("/", (req, res) => {
  res.send("Welcome to Allocation Service! Use /allocation?company=YourCompany");
});

app.listen(PORT, () => {
  console.log(`Allocation Service running on port ${PORT}`);
});
