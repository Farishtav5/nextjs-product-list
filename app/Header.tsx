import Link from "next/link";

export default function Header() {
    return (
        <header className="flex items-center justify-between gap-4 border-b border-gray-300 px-6 py-2">
            <nav className="flex gap-4">
                <Link href="/">Home</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/products">Products</Link>
            </nav>
        </header>
    );
}
