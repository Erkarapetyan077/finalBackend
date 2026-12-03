const express = require("express");
const pollRoutes = require("./routes/poll.routes");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

app.use(express.json());

app.use("/polls", pollRoutes);

app.use(errorMiddleware);

module.exports = app;
