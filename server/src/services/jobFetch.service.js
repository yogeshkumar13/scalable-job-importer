const axios = require("axios");
const xml2js = require("xml2js");
const SourceJob = require("../models/SourceJob");
const ImportLog = require("../models/ImportLog");
const jobQueue = require("../queues/job.queueEvents");

const parser = new xml2js.Parser({ explicitArray: false });

const fetchAndProcess = async (url) => {
  const res = await axios.get(url);
  const json = await parser.parseStringPromise(res.data);
  const jobs = json?.rss?.channel?.item || [];

  let newJobs = 0,
    updatedJobs = 0,
    failedJobs = [];

  for (let job of jobs) {
    const jobId =
      typeof job.guid === "string" ? job.guid : job.guid?._ || job.link;

    const jobData = {
      source: "job_feed",
      jobId,
      title: job.title,
      company: job["job:company"] || "Unknown",
      location: job["job:location"] || "Remote",
      url: job.link,
    };

    await SourceJob.create({
      source: url,
      jobId: jobData.jobId,
      rawData: job,
    });

    try {
      const result = await jobQueue.add("import", jobData);
      const r = await result.waitUntilFinished();
      r.status === "new" ? newJobs++ : updatedJobs++;
    } catch (e) {
      failedJobs.push({ jobId: jobData.jobId, reason: e.message });
    }
  }

  await ImportLog.create({
    fileName: url,
    totalFetched: jobs.length,
    totalImported: newJobs + updatedJobs,
    newJobs,
    updatedJobs,
    failedJobs,
  });
};

module.exports = fetchAndProcess;
