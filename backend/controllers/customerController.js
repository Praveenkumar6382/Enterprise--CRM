
const Customer = require("../models/Customer");

const logActivity = require("../utils/ActivityLogger");
const createNotification = require("../utils/createNotification");

// ========================================
// Create Customer
// ========================================

exports.createCustomer = async (req, res) => {
  try {
    const customer = await Customer.create({
      ...req.body,
      tenantId: req.user.tenantId,
    });

    console.log("Customer Created:", customer.name);

    // Activity
    await logActivity(
      req.user.id,
      "CREATE",
      "Customer",
      `Created customer ${customer.name}`
    );

    console.log("Activity Logged");

    // Notification
    await createNotification(
      req.user.id,
      `Customer ${customer.name} created`,
      "customer"
    );

    console.log("Notification Created");

    // ========================================
    // Socket.IO
    // ========================================

    const io = req.app.get("io");

    if (io) {
      io.to(`tenant:${req.user.tenantId}`).emit(
        "customerCreated",
        {
          message: `Customer ${customer.name} created`,
          customer,
        }
      );
    }

    res.status(201).json({
      success: true,
      message: "Customer created successfully",
      customer,
    });

  } catch (err) {
    console.log("ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ========================================
// Get All Customers
// ========================================

exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({
      tenantId: req.user.tenantId,
    });

    res.json(customers);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ========================================
// Get Customer By Id
// ========================================

exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findOne({
      _id: req.params.id,
      tenantId: req.user.tenantId,
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    res.json(customer);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ========================================
// Update Customer / Pipeline Stage
// ========================================

exports.updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findOneAndUpdate(
      {
        _id: req.params.id,
        tenantId: req.user.tenantId,
      },
      {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        stage: req.body.stage,
      },
      {
        new: true,
      }
    );

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    // Activity log
    await logActivity(
      req.user.id,
      "UPDATE",
      "Customer",
      `Updated customer ${customer.name}`
    );

    // Notification
    await createNotification(
      req.user.id,
      `Customer ${customer.name} updated`,
      "customer"
    );

    // ========================================
    // Socket.IO
    // ========================================

    const io = req.app.get("io");

    if (io) {
      io.to(`tenant:${req.user.tenantId}`).emit(
        "customerUpdated",
        {
          message: `Customer ${customer.name} updated`,
          customer,
        }
      );
    }

    res.json({
      success: true,
      message: "Customer updated successfully",
      customer,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ========================================
// Delete Customer
// ========================================

exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findOneAndDelete({
      _id: req.params.id,
      tenantId: req.user.tenantId,
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    // Activity
    await logActivity(
      req.user.id,
      "DELETE",
      "Customer",
      `Deleted customer ${customer.name}`
    );

    // Notification
    await createNotification(
      req.user.id,
      `Customer ${customer.name} deleted`,
      "customer"
    );

    // ========================================
    // Socket.IO
    // ========================================

    const io = req.app.get("io");

    if (io) {
      io.to(`tenant:${req.user.tenantId}`).emit(
        "customerDeleted",
        {
          message: `Customer ${customer.name} deleted`,
          customerId: customer._id,
        }
      );
    }

    res.json({
      success: true,
      message: "Customer deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

