const Asset = require("../models/assetModel");

// Get all assets
exports.getAllAssets = async (req, res) => {
    try {
        const assets = await Asset.findAll();
        res.json(assets);
    } catch (error) {
        res.status(500).json({ error: "Error fetching assets" });
    }
};

// Get asset by ID
exports.getAssetById = async (req, res) => {
    try {
        const asset = await Asset.findByPk(req.params.id);
        if (!asset) {
            return res.status(404).json({ error: "Asset not found" });
        }
        res.json(asset);
    } catch (error) {
        res.status(500).json({ error: "Error fetching asset" });
    }
};

// Create a new asset
exports.createAsset = async (req, res) => {
    try {
        const { name, type, value } = req.body;
        const newAsset = await Asset.create({ name, type, value });
        res.status(201).json(newAsset);
    } catch (error) {
        res.status(500).json({ error: "Error creating asset" });
    }
};

// Update an existing asset
exports.updateAsset = async (req, res) => {
    try {
        const asset = await Asset.findByPk(req.params.id);
        if (!asset) {
            return res.status(404).json({ error: "Asset not found" });
        }
        await asset.update(req.body);
        res.json(asset);
    } catch (error) {
        res.status(500).json({ error: "Error updating asset" });
    }
};

// Delete an asset
exports.deleteAsset = async (req, res) => {
    try {
        const asset = await Asset.findByPk(req.params.id);
        if (!asset) {
            return res.status(404).json({ error: "Asset not found" });
        }
        await asset.destroy();
        res.json({ message: "Asset deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Error deleting asset" });
    }
};
