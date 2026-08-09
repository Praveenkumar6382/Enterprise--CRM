const { Worker } = require("bullmq");
const Redis = require("ioredis");

// Redis connection (IMPORTANT FIX)
const connection = new Redis({
  maxRetriesPerRequest: null,
});

const worker = new Worker(
  "emailQueue",
  async (job) => {
    console.log("📩 Email Job Received:");
    console.log(job.data);

    console.log(`Sending email to: ${job.data.email}`);

    return true;
  },
  { connection }
);

worker.on("completed", (job) => {
  console.log(`✅ Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.log(`❌ Job failed: ${job.id}`, err);
});

console.log("🚀 BullMQ Worker Running...");