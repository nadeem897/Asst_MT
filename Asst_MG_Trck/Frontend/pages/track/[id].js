import { useState, useEffect } from "react";
import { useRouter } from "next/router";

const TrackAsset = () => {
    const router = useRouter();
    const { id } = router.query;

    const [asset, setAsset] = useState(null);

    useEffect(() => {
        if (id) {
            fetch(`/api/assets/${id}/track`)
                .then((res) => res.json())
                .then((data) => setAsset(data))
                .catch((err) => console.error("Error fetching asset:", err));
        }
    }, [id]);

    if (!asset) {
        return <p>Loading asset details...</p>;
    }

    return (
        <div>
            <h1>Track Asset</h1>
            <p><strong>Asset Name:</strong> {asset.name}</p>
            <p><strong>Type:</strong> {asset.type}</p>
            <p><strong>Current Location:</strong> {asset.location || "Unknown"}</p>
            <p><strong>Status:</strong> {asset.status || "Not Available"}</p>
        </div>
    );
};

export default TrackAsset;
