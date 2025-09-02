const express = require("express");
const cors = require('cors');
const app = express();
const classRoutes = require("./routes/classRoutes");
const loggerMiddleware = require("./middleware/logger");
const { metricsMiddleware, register } = require('./metrics');

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.use(loggerMiddleware);
app.use(metricsMiddleware);
app.use("/class", classRoutes);

module.exports = app;
