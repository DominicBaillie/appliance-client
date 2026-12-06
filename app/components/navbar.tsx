import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-[#333333] text-[#f3c6ec] p-4 flex flex-col md:flex-row md:justify-between md:items-center">
            <h1 className="text-xl font-bold mb-2 md:mb-0">AppliancesClient</h1>
            <ul className="flex flex-col md:flex-row md:space-x-4">
                <li><Link href="/" className="hover:text-[#dbfcf9]">Home</Link></li>
                <li><Link href="/about" className="hover:text-[#dbfcf9]">About</Link></li>
                <li><Link href="/appliances" className="hover:text-[#dbfcf9]">Appliances</Link></li>
                <li><Link href="/create" className="hover:text-[#dbfcf9]">Create</Link></li>
            </ul>
        </nav>
    )
}