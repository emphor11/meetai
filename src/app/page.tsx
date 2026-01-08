"use client"
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
export default function Home() {

  const {data: session} = authClient.useSession()

  const [name,setName] = useState("");
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  const onSubmit = () =>{
    authClient.signUp.email({
      email,
      password,
      name
    },{
      onRequest: (ctx) => {
          //show loading
      },
      onSuccess: (ctx) => {
          //redirect to the dashboard or sign in page
      },
      onError: (ctx) => {
          // display the error message
          alert(ctx.error.message);
      },})
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {session ? (
        <div>
          <p>Logged in as {session.user.email}</p>
        </div>
      ):(<div className="space-y-4">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button onClick={onSubmit}>Sign up</Button>
      </div>)}
    </div>
  );
}
