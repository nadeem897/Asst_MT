const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/**
 * Fetch all assets
 */
export async function fetchAssets() {
    const response = await fetch(`${API_URL}/assets`);
    if (!response.ok) {
        throw new Error("Failed to fetch assets");
    }
    return response.json();
}

/**
 * Fetch a single asset by ID
 * @param {string} id 
 */
export async function fetchAssetById(id) {
    const response = await fetch(`${API_URL}/assets/${id}`);
    if (!response.ok) {
        throw new Error("Failed to fetch asset");
    }
    return response.json();
}

/**
 * Add a new asset
 * @param {object} assetData 
 */
export async function addAsset(assetData) {
    const response = await fetch(`${API_URL}/assets`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(assetData),
    });
    if (!response.ok) {
        throw new Error("Failed to add asset");
    }
    return response.json();
}

/**
 * Update an existing asset
 * @param {string} id 
 * @param {object} assetData 
 */
export async function updateAsset(id, assetData) {
    const response = await fetch(`${API_URL}/assets/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(assetData),
    });
    if (!response.ok) {
        throw new Error("Failed to update asset");
    }
    return response.json();
}

/**
 * Delete an asset
 * @param {string} id 
 */
export async function deleteAsset(id) {
    const response = await fetch(`${API_URL}/assets/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        throw new Error("Failed to delete asset");
    }
    return response.json();
}

/**
 * Bulk upload assets via CSV/Excel
 * @param {File} file 
 */
export async function bulkUploadAssets(file) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_URL}/assets/bulk-upload`, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        throw new Error("Failed to upload assets in bulk");
    }
    return response.json();
}
