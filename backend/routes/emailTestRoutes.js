const express = require("express");
const router = express.Router();

const emailQueue = require("../queues/emailQueue");

router.get("/", async (req, res) => {

  await emailQueue.add("sendEmail", {
    email: "test@gmail.com",
    subject: "Welcome"
  });

  res.json({
    message: "Email added to queue"
  });

});

module.exports = router;