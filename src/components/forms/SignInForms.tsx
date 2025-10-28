"use client"
import { useForm, SubmitHandler } from "react-hook-form";
import * as z from "zod"
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { UserSignInSchema } from "@/types/signintype";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

type FormInput = z.infer<typeof UserSignInSchema>


export default function SignInForm() {
    const form = useForm<FormInput>({
        resolver: zodResolver(UserSignInSchema),
        defaultValues: {
            username: "",
            email: "",
            password: ""
        }
    })

    return (
        <Form {...form}>
      <form onSubmit={form.handleSubmit()}>
        <div className="flex flex-col gap-5">
        
        <FormField control={form.control} name="email" 
        render={({field}) => (
          <FormItem>
            <FormLabel>Username/Email</FormLabel>
            <FormControl>
              <Input type="text" id="usernameOrEmail" placeholder="Enter your email" {...field}/>
            </FormControl>
            <FormMessage/>
          </FormItem>
        )}/>

        <FormField control={form.control} name="password" render={({field}) => (
          <FormItem>
            <FormLabel>Password</FormLabel>
            <FormControl>
              <Input placeholder="Enter your password" {...field}/>
            </FormControl>
            <FormMessage/>
          </FormItem>
        )}/>
        <Link href={'/sign-up'} className="text-muted-foreground text-xs hover:text-black underline">Forgot your password?</Link>
        <Button type="submit" className="transition cursor-pointer hover:bg-gray-700">Sign In</Button>
        <Link href={'/sign-up'} className="text-muted-foreground mx-auto text-xs hover:text-black underline">Haven't registered yet? Sign up here!</Link>
      </div>
      </form>
    </Form>
    )
}