const multer = require("multer");
const xlsx = require("xlsx");
const csvParser = require("csv-parser");
const fs = require("fs");
const path = require("path");
const Asset = require("../models/assetModel");

// Configure multer storage
const upload = multer({ dest: "uploads/" });

// Handle file upload
exports.uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const filePath = path.join(__dirname, "../uploads", req.file.filename);
        const fileExt = path.extname(req.file.originalname).toLowerCase();

        let assets = [];

        if (fileExt === ".csv") {
            assets = await parseCSV(filePath);
        } else if (fileExt === ".xlsx") {
            assets = await parseExcel(filePath);
        } else {
            return res.status(400).json({ error: "Unsupported file format. Upload CSV or Excel file." });
        }

        // Insert data into the database
        await Asset.bulkCreate(assets);

        // Delete uploaded file after processing
        fs.unlinkSync(filePath);

        res.status(200).json({ message: "Assets uploaded successfully", assets });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error processing bulk upload" });
    }
};

// Function to parse CSV file
const parseCSV = (filePath) => {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(filePath)
            .pipe(csvParser())
            .on("data", (data) => results.push(data))
            .on("end", () => resolve(results))
            .on("error", (error) => reject(error));
    });
};

// Function to parse Excel file
const parseExcel = (filePath) => {
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    return xlsx.utils.sheet_to_json(sheet);
};
