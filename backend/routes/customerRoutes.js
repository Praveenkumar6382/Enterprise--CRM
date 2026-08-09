const express = require("express");
const router = express.Router();

const {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/customerController");

const authMiddleware = require("../middleware/authMiddleware");

// Create Customer
router.post("/", authMiddleware, createCustomer);

// Get All Customers
router.get("/", authMiddleware, getCustomers);


//Get Customer by Id
router.get("/:id", authMiddleware, getCustomerById);


// Update Customer Stage
router.put("/:id", authMiddleware, updateCustomer);

//Delete customer
router.delete("/:id", authMiddleware, deleteCustomer);

module.exports = router;
