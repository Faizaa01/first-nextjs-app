"use client";
import { useEffect } from "react";

const Error = ({error, reset}) => {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="h-[80vh] flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold text-red-500">Error</h1>
            <p className="text-lg mt-2">An error occurred while loading the page.</p>
            <button onClick={reset} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                Try Again
            </button>
        </div>
    );
};

export default Error;