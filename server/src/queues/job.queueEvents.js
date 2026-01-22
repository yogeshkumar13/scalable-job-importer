const { QueueEvents } = require("bullmq");
const connection = require("../config/redis");

const queueEvents = new QueueEvents("job-import-queue", {
  connection,
});

queueEvents.on("completed", ({ jobId }) => {
  console.log("Queue event completed:", jobId);
});

queueEvents.on("failed", ({ jobId }) => {
  console.log("Queue event failed:", jobId);
});
