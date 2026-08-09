const { Queue } = require("bullmq");
const Redis = require("ioredis");

const connection = new Redis();

const emailQueue = new Queue("emailQueue", { connection });

async function addJob() {
  await emailQueue.add("sendEmail", {
    email: "test@gmail.com",
    subject: "CRM Test Email",
    message: "Hello from BullMQ",
  });

  console.log("📤 Job added to queue");
}

addJob();