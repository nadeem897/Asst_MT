const express = require("express");
const router = express.Router();
const assetController = require("../controllers/assetController");
const authMiddleware = require("../middleware/authMiddleware");

// Asset routes
router.get("/", authMiddleware, assetController.getAllAssets);
router.get("/:id", authMiddleware, assetController.getAssetById);
router.post("/", authMiddleware, assetController.createAsset);
router.put("/:id", authMiddleware, assetController.updateAsset);
router.delete("/:id", authMiddleware, assetController.deleteAsset);

module.exports = router;
