const express = require("express");

const {
  uploadFile,
  getFiles,
} = require("../controllers/fileController");

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const upload = require("../config/multer");

const router = express.Router();


// UPLOAD FILE
router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  uploadFile
);


// GET FILES
router.get(
  "/",
  authMiddleware,
  getFiles
);

module.exports = router;