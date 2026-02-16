import Link from "next/link";

const not_found = () => {
    return (
        <div className="h-[80vh] flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold text-red-500">404 - Page Not Found</h1>
            <p className="text-lg mt-2">Sorry, the page you are looking for does not exist.</p>
            <Link href="/" className="text-blue-500 hover:underline mt-4">
                Go back to Home
            </Link>
        </div>
    );
};

export default not_found;