import { useEffect, useState } from "react";
import { fetchAssets } from "../utils/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
    const [assets, setAssets] = useState([]);

    useEffect(() => {
        fetchAssets().then(setAssets);
    }, []);

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1 p-6">
                <Navbar />
                <h1 className="text-2xl font-bold mb-4">Asset Management Dashboard</h1>
                <ul className="bg-white shadow rounded p-4">
                    {assets.length > 0 ? (
                        assets.map(asset => (
                            <li key={asset.id} className="p-2 border-b last:border-b-0">
                                {asset.name} - {asset.type} - ${asset.value}
                            </li>
                        ))
                    ) : (
                        <p>No assets available.</p>
                    )}
                </ul>
            </div>
        </div>
    );
}
