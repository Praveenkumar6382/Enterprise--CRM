const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const {
  createTask,getTasks, getTaskById, updateTask, deleteTask, completeTask
  
} = require("../controllers/taskController");

// Create Task
router.post(
  "/",
  auth,
  authorize("Admin", "Manager", "Sales"),
  createTask
);
 
// Get all tasks
router.get("/",
  auth,
  authorize("Admin", "Manager", "Sales"),
  getTasks
);

// Get task by ID
router.get("/:id",
  auth,
  authorize("Admin", "Manager", "Sales"),
  getTaskById
);

//Update Task
router.put("/:id",auth,authorize("Admin", "Manager", "Sales"),
updateTask);

//Delete Task
router.delete("/:id",auth,authorize("Admin", "Manager", "Sales"),
deleteTask);


//complete task
router.patch("/:id/complete",auth,authorize("Admin", "Manager", "Sales"),
completeTask);


module.exports = router;