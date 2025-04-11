import { useState } from "react";
import * as XLSX from "xlsx";
import { uploadBulkAssets } from "../utils/api";

export default function BulkUpload() {
    const [file, setFile] = useState(null);
    const [data, setData] = useState([]);

    const handleFileUpload = (event) => {
        const selectedFile = event.target.files[0];
        setFile(selectedFile);

        const reader = new FileReader();
        reader.onload = (e) => {
            const binaryStr = e.target.result;
            const workbook = XLSX.read(binaryStr, { type: "binary" });
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const parsedData = XLSX.utils.sheet_to_json(sheet);
            setData(parsedData);
        };
        reader.readAsBinaryString(selectedFile);
    };

    const handleSubmit = async () => {
        if (data.length === 0) {
            alert("Please upload a valid CSV or Excel file.");
            return;
        }
        try {
            await uploadBulkAssets(data);
            alert("Assets uploaded successfully!");
        } catch (error) {
            alert("Error uploading assets.");
        }
    };

    return (
        <div>
            <h1>Bulk Asset Upload</h1>
            <input type="file" accept=".csv,.xlsx" onChange={handleFileUpload} />
            {data.length > 0 && (
                <button onClick={handleSubmit}>Upload Assets</button>
            )}
        </div>
    );
}
