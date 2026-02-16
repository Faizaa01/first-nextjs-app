import Link from 'next/link';

const page = () => {
    return (
        <div className='text-center'>
            <h1 className="text-2xl font-bold mt-10">All Blogs</h1>
            <Link href="/blog/blogpost/javascript" className="block mt-5 px-4 py-2">Blogposts</Link>
            <h1 className='mt-10 font-semibold'> Try routes: javascript, python, java, cpp, ruby, go, php, kotlin </h1>
            <h1>in /blogpost/slug </h1>
        </div>
    );
};

export default page;