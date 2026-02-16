// "use client";
// import React, { useState } from 'react';

const about = () => {
    // const [count, setCount] = useState(0);
    return (
        <div className='p-10 font-extralight font-serif text-5xl text-center text-sky-800'>
            <h1>About Page</h1>
            <p>This is the about page of our application.</p>
            {/* <p>Count: {count}</p>
            <button className='border p-2' onClick={() => setCount(count + 1)}>Increment</button> */}
        </div>
    );
};

export default about;

export const metadata = {
  title: "About Page",
  description: "This is the about page of our application.",
};
