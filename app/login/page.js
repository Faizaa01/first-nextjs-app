"use client"
import { useSession, signIn, signOut } from "next-auth/react";

export default function Login() {
const { data: session } = useSession()

  if (session) {
    return <>
    <div className="text-md text-center m-8">
      <div className="text-teal-500 m-3">You are signed in as <span className="text-fuchsia-800">{session.user.email}</span></div>
      <button className="px-4 py-2 bg-black text-white" onClick={() => signOut()}>Sign out</button>
    </div>
    </>
  }
  return <>
  <div className="text-md text-center m-8">
     <div className="text-teal-500 m-3">You are not signed in <br/> </div>
    <button className="px-4 py-2 m-8 bg-black text-white" onClick={() => signIn()}>Sign in with GitHub</button>
  </div>
  </>
}