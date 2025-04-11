import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-gray-800 text-white h-screen p-5">
            <h2 className="text-xl font-bold mb-4">Menu</h2>
            <ul className="space-y-3">
                <li>
                    <Link href="/">
                        <span className="cursor-pointer block p-2 hover:bg-gray-700 rounded">Dashboard</span>
                    </Link>
                </li>
                <li>
                    <Link href="/add">
                        <span className="cursor-pointer block p-2 hover:bg-gray-700 rounded">Add Asset</span>
                    </Link>
                </li>
                <li>
                    <Link href="/track">
                        <span className="cursor-pointer block p-2 hover:bg-gray-700 rounded">Track Assets</span>
                    </Link>
                </li>
                <li>
                    <Link href="/maintenance">
                        <span className="cursor-pointer block p-2 hover:bg-gray-700 rounded">Maintenance</span>
                    </Link>
                </li>
                <li>
                    <Link href="/settings">
                        <span className="cursor-pointer block p-2 hover:bg-gray-700 rounded">Settings</span>
                    </Link>
                </li>
            </ul>
        </aside>
    );
}
