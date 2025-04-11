import { useState, useEffect } from "react";
import { useRouter } from "next/router";

const EditAsset = () => {
    const router = useRouter();
    const { id } = router.query;

    const [asset, setAsset] = useState({ name: "", type: "", value: "" });

    useEffect(() => {
        if (id) {
            fetch(`/api/assets/${id}`)
                .then((res) => res.json())
                .then((data) => setAsset(data))
                .catch((err) => console.error("Error fetching asset:", err));
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setAsset((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch(`/api/assets/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(asset),
        });

        if (res.ok) {
            router.push("/");
        } else {
            alert("Failed to update asset");
        }
    };

    return (
        <div>
            <h1>Edit Asset</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" value={asset.name} onChange={handleChange} required />
                <input type="text" name="type" value={asset.type} onChange={handleChange} required />
                <input type="number" name="value" value={asset.value} onChange={handleChange} required />
                <button type="submit">Update Asset</button>
            </form>
        </div>
    );
};

export default EditAsset;
