const express = require("express");

const {
  createTask,
  getTasks,
  updateTaskStatus,
} = require("../controllers/taskController");

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const router = express.Router();


// CREATE TASK
router.post(
  "/create",
  authMiddleware,
  createTask
);


// GET TASKS
router.get(
  "/",
  authMiddleware,
  getTasks
);


// UPDATE STATUS
router.put(
  "/:id/status",
  authMiddleware,
  updateTaskStatus
);

module.exports = router;