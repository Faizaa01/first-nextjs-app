import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div className="flex justify-between px-10 p-4 bg-gray-800 text-white text-center">
            <h1 className="text-xl font-bold">My First Next.js <br/> Website</h1>
            <ul className="flex justify-center space-x-4 mt-2">
                <li><Link href="/" className="hover:text-gray-300">Home</Link></li>
                <li><Link href="/blog" className="hover:text-gray-300">Blog</Link></li>
                <li><Link href="/about" className="hover:text-gray-300">About</Link></li>
                <li><Link href="/contact" className="hover:text-gray-300">Contact</Link></li>
                <li><Link href="/login" className="hover:text-gray-300">Login</Link></li>
            </ul>
        </div>
    );
};

export default Navbar;