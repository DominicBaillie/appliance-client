import Link from "next/link";

export default function Navbar(){
    return(
        <nav className="bg-gray-900 text-white p-4 flex flex-col md:flex-row md:justify-between md:items-center">
           <h1 className="text-xl font-bold mb-2 md:mb-0">ApplianceClient</h1>
           <ul className="flex flex-col md:flex-row md:space-x-4">
               <li><Link href="/" className="hover:text-gray-300">Home</Link></li>
               <li><Link href="/about" className="hover:text-gray-300">About</Link></li>
               <li><Link href="/appliances" className="hover:text-gray-300">Appliances</Link></li>
               <li><Link href="/appliances/create" className="hover:text-gray-300">Create</Link></li>
           </ul>
       </nav>
    )
}