"use client"
import Image from "next/image";
import Link from "next/link";


export default function Home() {
  const handleClick = async () => {
    let a = await fetch("/api/add", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name: "John Doe", age: 30 })
    })
    let res = await a.json()
    console.log(res)
  }
  

  return (
    <div className="mb-16">
    <div className="bg-blue-950 border-8 border-lime-900 gap-8 flex px-24 py-16 text-xl text-center text-red-300">
      <div className="container m-auto w-xl">
        Hello world, i am here again, to turn the world upside down by learning Nextjs yay!!!!
      </div>
      <div className="container">
        <Image className="mx-auto border-4 border-pink-300" loading="eager" width={500} height={500} src="https://www.shutterstock.com/image-vector/boy-look-towards-sky-hill-600nw-2495590565.jpg" alt="Logo"/>
      </div>
    </div>

    <div className="text-center py-4">
      <h1 className="text-4xl font-bold p-4">Next.js API routes demo</h1>
      <button className="text-xl bg-indigo-200 font-semibold border-2 px-4" onClick={handleClick}>Click</button>
    </div>
      <hr className="border-t-2 border-gray-300 my-4"/>
      <div className="flex gap-4 justify-around mt-10">
        <Link href="/error" className="text-2xl font-bold text-center border-2 border-red-500 px-4 py-2 bg-red-300 rounded-full">Try out Error page</Link>
        <Link href="/not_found" className="text-2xl font-bold text-center border-2 border-blue-500 px-4 py-2 bg-blue-300 rounded-full">Try out Not Found page</Link>
      </div>
      <div className="text-center">
      <Link href="/admin" className="text-center text-xl bg-indigo-200 font-semibold border-2 px-4">
        I am Admin
      </Link>
      </div>
    </div>
  );
}
