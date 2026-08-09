const Task = require("../models/Task");

// Create Task
exports.createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      createdBy: req.user.id,
      tenantId: req.user.tenantId,
    });

    res.status(201).json({ 
        success: true, message:"Task created successfully",
         data: task });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message

       });
    }
}

//get all tasks

exports.getTasks = async (req, res) => {
  try {
    let tasks;
    if (req.user.role === "Sales") {
    tasks = await Task.find({
         tenantId: req.user.tenantId, 
         assignedTo: req.user.id })
    .populate("assignedTo", "name email")
    .populate("lead", "name")
} else {
    tasks = await Task.find({ tenantId: req.user.tenantId })
    .populate("assignedTo", "name email")
    .populate("lead", "name");
}
 res.status(200).json({ success: true,
    count: tasks.length, message:"All tasks get fetched successfully",
     data: tasks });



  } catch (error) {
    res.status(400).json({ 
        success: false,
         message: error.message });
  }
}

//get task by id
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "name email")
      .populate("lead", "name");
  if (!task) {
      return res.status(404).json({ 
        success: false,
         message: "Task not found" });
      } res.status(200).json({ 
        success: true,
            message:"Fethed particular task successfully",
          data: task });
  }
    catch (error) {
    res.status(400).json({ 
        success: false,
         message: error.message });
  }
}

//update  task

// Update Task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Task
// ==========================
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Mark Task as Completed
// ==========================
exports.completeTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        status: "Completed",
      },
      {
        new: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task marked as completed",
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};