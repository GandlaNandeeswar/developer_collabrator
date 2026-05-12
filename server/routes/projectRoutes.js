const express = require("express");

const {
  createProject,
  getProjects,
} = require("../controllers/projectController");

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const router = express.Router();


// CREATE PROJECT
router.post(
  "/create",
  authMiddleware,
  createProject
);


// GET PROJECTS
router.get(
  "/",
  authMiddleware,
  getProjects
);

module.exports = router;