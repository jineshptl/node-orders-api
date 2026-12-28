const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

// fake data
const orders = [
  { id: 1, item: "keyboard", quantity: 2 },
  { id: 2, item: "monitor", quantity: 1 },
];

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.get("/orders", (req, res) => res.json(orders));

app.listen(port, "127.0.0.1", () => console.log(`Listening on port ${port}`));
