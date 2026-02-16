import Link from 'next/link';
import React from 'react';

const page = () => {
    return (
        <div>
            <div className="text-center text-xl mt-4 font-mono"> Welcome Genius Admin </div>
            <div className='text-center mt-10 space-x-4'>
                <Link href="/admin/login" className="text-blue-500 hover:underline">
                    Admin Login
                </Link>
                <Link href="/admin/logout" className="text-blue-500 hover:underline">
                    Logout
                </Link>
            </div>
        </div>
    );
};

export default page;