const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("AI Photo Studio Server Ready!");
});

app.listen(process.env.PORT || 3000);
