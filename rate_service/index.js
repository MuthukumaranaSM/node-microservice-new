const express = require("express");
const app = express();
const PORT = 3000;

// Rate Service
app.get("/rate", (req, res) => {
  const company = req.query.company || "Unknown";

  // epoch time (milliseconds since Jan 1, 1970)
  const time = Date.now();

  // random value between 1000 and 10000
  const value = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;

  res.json({
    company: company,
    time: time,
    value: value
  });
});

app.get("/", (req, res) => {
  res.send("Welcome to Rate Service! Use /rate?company=YourCompany");
});

app.listen(PORT, () => {
  console.log(`Rate Service running on port ${PORT}`);
});
