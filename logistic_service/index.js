const express = require("express");
const app = express();
const PORT = 3000;

// Logistic Service endpoint
app.get("/logistic", (req, res) => {
  const company = req.query.company || "Unknown";

  // epoch time
  const time = Date.now();

  // Example hardcoded array of locations
  const locations = ["Colombo", "Galle", "Kandy", "Jaffna", "Negombo"];

  res.json({
    company: company,
    time: time,
    location: locations
  });
});

// Optional: default route for quick check
app.get("/", (req, res) => {
  res.send("Welcome to Logistic Service! Use /logistic?company=YourCompany");
});

app.listen(PORT, () => {
  console.log(` Logistic Service running on port ${PORT}`);
});
