require("dotenv").config();

const app = require("./app");
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
const connectDB = require("./config/dbconnection");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`SmartBudget API listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
