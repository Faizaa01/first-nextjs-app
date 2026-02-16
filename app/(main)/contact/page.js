"use client";
import Script from 'next/script';
import { submitAction } from '@/actions/form';
import { useRef } from 'react';

const contact = () => {
    let ref = useRef();
    return (
        <div>
            <Script id='contact-page-script'>
                {`alert("Welcome to the Contact Page!");`}
            </Script>
            <div className='p-10 font-extralight font-serif text-5xl text-center text-violet-300'>
                <h1>++ Contact Page ++</h1>
                <p>This is the contact page of our application.</p>
            </div>

            <div className='text-center text-xl'>
                <form className="" ref={ref} action={(e)=>{submitAction(e); ref.current.reset()}}>
                    <div>
                        <label htmlFor="name">Name: </label>
                        <input className='border border-gray-300 rounded m-2 px-4 py-2' type="text" id="name" name="name" />
                    </div>
                    <div>
                        <label htmlFor="address">Address: </label>
                        <input className='border border-gray-300 rounded m-2 px-4 py-2' type="text" id="address" name="address" />
                    </div>
                    <button className='bg-blue-300 text-white m-2 px-4 py-2 rounded'>Submit</button>
                </form>
            </div>
        </div>
    );
};

export default contact;

// export const metadata = {
//   title: "Contact Page",
//   description: "This is the contact page of our application.",
// };
