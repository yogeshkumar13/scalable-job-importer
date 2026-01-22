const { Worker } = require("bullmq");
const connection = require("../config/redis");

const worker = new Worker(
  "job-import-queue",
  async (job) => {
    console.log("Processing job:", job.id);
  },
  { connection }
);

 worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.log(`Job ${job?.id} failed`, err.message);
});
