const express = require("express");

const {
  connectGitHub,
  getGitHubProfile,
} = require("../controllers/githubController");

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const router = express.Router();


// CONNECT GITHUB
router.post(
  "/connect",
  authMiddleware,
  connectGitHub
);


// GET PROFILE
router.get(
  "/profile/:username",
  authMiddleware,
  getGitHubProfile
);

module.exports = router;