const express = require("express");

const {
  createTeam,
  getTeams,
} = require("../controllers/teamController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE TEAM
router.post(
  "/create",
  authMiddleware,
  createTeam
);


// GET ALL TEAMS
router.get(
  "/",
  authMiddleware,
  getTeams
);

module.exports = router;