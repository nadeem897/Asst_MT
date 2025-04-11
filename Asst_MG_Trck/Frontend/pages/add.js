import { useState } from "react";
import { useRouter } from "next/router";

const AddAsset = () => {
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [value, setValue] = useState("");
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("/api/assets", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, type, value }),
        });
        if (res.ok) {
            router.push("/");
        } else {
            alert("Failed to add asset");
        }
    };

    return (
        <div>
            <h1>Add Asset</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Asset Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="text" placeholder="Asset Type" value={type} onChange={(e) => setType(e.target.value)} required />
                <input type="number" placeholder="Asset Value" value={value} onChange={(e) => setValue(e.target.value)} required />
                <button type="submit">Add Asset</button>
            </form>
        </div>
    );
};

export default AddAsset;
