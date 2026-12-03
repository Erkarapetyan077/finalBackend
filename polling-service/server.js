require("dotenv").config();

const app = require("./src/app");
const sequelize = require("./src/config/database");
const { Poll, Vote } = require("./src/models");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await sequelize.authenticate();

    console.log("Database connected successfully");

    console.log("Registered models:", Object.keys(sequelize.models));

    await sequelize.sync();

    console.log("Database tables synchronized");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to connect to database:", error);
  }
}

startServer();