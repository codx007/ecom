"use client"

import { useSession, signIn, signOut } from "next-auth/react"

export default function Home() {
  const { data: session } = useSession()
  if(!session){
    return <div className="bg-pink-900 w-screen h-screen flex items-center">
      <div className="text-center w-full">
        <button onClick={() => signIn('google')} className="bg-white rounded-lg px-4 p-2">Login</button>
      </div>
    </div>;
  }

  return (
    <div>
      logged in {session.user.email}
      <div className="text-center w-full">
        <button onClick={() => signOut('google')} className="bg-red-800 rounded-lg px-4 p-2 border-amber-300">Logout</button>
        <a href="" className="p-2 m-2 bg-amber-800">
          <button>Resume Video</button>
          </a>
      </div>
    </div>
    
  );
}
