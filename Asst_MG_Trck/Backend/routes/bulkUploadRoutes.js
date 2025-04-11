const express = require("express");
const router = express.Router();
const multer = require("multer");
const bulkUploadController = require("../controllers/bulkUploadController");

// Configure multer for file uploads
const upload = multer({ dest: "uploads/" });

// Route to handle bulk asset upload
router.post("/upload", upload.single("file"), bulkUploadController.uploadFile);

module.exports = router;
