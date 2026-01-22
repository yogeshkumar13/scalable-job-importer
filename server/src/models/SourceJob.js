const mongoose = require("mongoose");

const sourceJobSchema = new mongoose.Schema(
  {
    source: String,
    jobId: String,
    rawData: Object,
  },
  { timestamps: true }
);

module.exports = mongoose.model("SourceJob", sourceJobSchema);
