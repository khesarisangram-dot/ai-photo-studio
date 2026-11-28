const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI Photo Studio Ready!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server Started");
});
