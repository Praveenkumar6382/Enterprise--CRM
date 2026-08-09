{/*const express = require("express");
const router = express.Router();
const Company = require("../models/Company");
const { v4: uuidv4 } = require("uuid");

router.post("/register", async (req, res) => {
  try {
    const { companyName, companyEmail } = req.body;

    const existingCompany = await Company.findOne({
      companyEmail,
    });

    if (existingCompany) {
      return res.status(400).json({
        message: "Company already exists",
      });
    }

    const company = await Company.create({
      companyName,
      companyEmail,
      tenantId: uuidv4(),
    });

    res.status(201).json({
      success: true,
      company,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router; */}