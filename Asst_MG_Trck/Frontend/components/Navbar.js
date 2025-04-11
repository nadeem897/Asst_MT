import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-blue-600 p-4 text-white">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold">Asset Management</h1>
                <ul className="flex space-x-4">
                    <li>
                        <Link href="/">
                            <span className="cursor-pointer hover:underline">Dashboard</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="/add">
                            <span className="cursor-pointer hover:underline">Add Asset</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="/track">
                            <span className="cursor-pointer hover:underline">Track Assets</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="/login">
                            <span className="cursor-pointer hover:underline">Login</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
