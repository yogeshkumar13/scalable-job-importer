require("dotenv").config();
require("./queues/job.worker");
require("./queues/job.queueEvents");
const app = require("./app");
const connectDB = require("./config/db");
require("./queues/job.worker");

connectDB();

app.listen(process.env.PORT, () =>
  console.log("🚀 Server running on port 5000")
);
