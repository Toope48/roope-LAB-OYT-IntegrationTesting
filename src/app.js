const express = require("express");
const convertRoute = require("./routes/convert");

const app = express();

app.use("/api", convertRoute);

module.exports = app;
