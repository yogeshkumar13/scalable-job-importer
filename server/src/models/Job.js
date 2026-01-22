const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    source: String,
    jobId: { type: String, unique: true },
    title: String,
    company: String,
    location: String,
    url: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
