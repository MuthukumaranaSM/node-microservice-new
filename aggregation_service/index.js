const express = require("express");
const http = require("http"); // built-in
const app = express();
const PORT = 3000;

// Helper function to call another service
function callService(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (resp) => {
      let data = "";

      // collect chunks
      resp.on("data", (chunk) => {
        data += chunk;
      });

      // response complete
      resp.on("end", () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve({ value: "no response" });
        }
      });
    }).on("error", () => {
      resolve({ value: "no response" });
    });
  });
}

// Aggregator route
app.get("/aggregate", async (req, res) => {
  const company = req.query.company || "Unknown";
  const time = Date.now(); // current time

  // service URLs
  const rateUrl = `http://localhost:3001/rate?company=${company}`;
  const allocationUrl = `http://localhost:3002/allocation?company=${company}`;
  const logisticUrl = `http://localhost:3003/logistic?company=${company}`;

  // call services in parallel
  const [rate, allocation, logistic] = await Promise.all([
    callService(rateUrl),
    callService(allocationUrl),
    callService(logisticUrl),
  ]);

  // aggregate results
  res.json({
    company: company,
    time: time,
    value: rate.value || "no response",
    duration: allocation.value || "no response",
    location: logistic.location || ["no response"],
  });
});

app.get("/", (req, res) => {
  res.send("Welcome to Aggregator Service! Use /aggregate?company=YourCompany");
});

app.listen(PORT, () => {
  console.log(`Aggregator Service running on port ${PORT}`);
});
