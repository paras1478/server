const express = require('express');

const app = express();

app.get("/", (req, res) => {
  console.log(" hello world");
  res.json("hello")
});

app.listen(3000);
