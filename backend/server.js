console.log("SERVER FILE LOADED");

const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Server alive");
});

app.listen(5000, () => {
  console.log("LISTENING ON PORT 5000");
});
