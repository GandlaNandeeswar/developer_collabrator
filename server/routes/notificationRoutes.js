const express = require("express");

const {
  getNotifications,
  markAsRead,
} = require("../controllers/notificationController");

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const router = express.Router();


// GET NOTIFICATIONS
router.get(
  "/",
  authMiddleware,
  getNotifications
);


// MARK AS READ
router.put(
  "/:id/read",
  authMiddleware,
  markAsRead
);

module.exports = router;