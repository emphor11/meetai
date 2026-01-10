"use client"

import { z} from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link"
import { useForm } from "react-hook-form";
import { OctagonAlert } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { Card,CardContent } from "@/components/ui/card";
import { Alert,AlertTitle } from "@/components/ui/alert";
import { Form,FormField,FormItem } from "@/components/ui/form";



const formSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string().min(1, {message:"Password is required"})
})

export const SignUpView = () =>{
    const router = useRouter();
    const [error,setError] = useState<string | null>(null)
    

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name:"",
            email: "",
            password: ""
        }
    })
    const onSubmit = async (data: z.infer<typeof formSchema>) =>{
        setError(null)
        await authClient.signUp.email({
            name: data.name,
            email: data.email, // user email address
            password: data.password,
        }, {
            onSuccess: (ctx) => {
                router.push("/dashboard")

            },
            onError: (ctx) => {
                // display the error message
                alert(ctx.error.message);
            },})
    }

    return (
        <div className="flex min-h-screen items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="p-6 space-y-4">
              <h1 className="text-xl font-semibold text-center">
                Sign Up
              </h1>
      
              {error && (
                <Alert variant="destructive">
                  <OctagonAlert className="h-4 w-4" />
                  <AlertTitle>{error}</AlertTitle>
                </Alert>
              )}
      
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <Input
                          {...field}
                          type="name"
                          placeholder="Name"
                        />
                      </FormItem>
                    )}/>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <Input
                          {...field}
                          type="email"
                          placeholder="Email"
                        />
                      </FormItem>
                    )}
                  />
      
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <Input
                          {...field}
                          type="password"
                          placeholder="Password"
                        />
                      </FormItem>
                    )}
                  />
                  <Button onClick={()=>{
                    authClient.signIn.social({
                        provider: "google"
                    })
                    
                  }}
                  variant="outline"
                  type="button"
                  className="w-full">
                    Google
                  </Button>
                  <Button onClick={()=>{
                    authClient.signIn.social({
                        provider: "github"
                    })
                    
                  }}
                  variant="outline"
                  type="button"
                  className="w-full">
                    Github
                  </Button>
      
                  <Button type="submit" className="w-full">
                    Sign in
                  </Button>
                </form>
              </Form>
      
              <p className="text-sm text-center text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link href="/sign-up" className="underline">
                  Sign up
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      );
      



}