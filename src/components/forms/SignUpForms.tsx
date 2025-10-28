"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { UserSignUpSchema } from "@/types/signuptype";

type FormInput = z.infer<typeof UserSignUpSchema>


export default function SignUpForm() {
  const form = useForm<FormInput>({
    resolver: zodResolver(UserSignUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      password: "",
      password_confirm: "",
      email: "",
    }})

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit()}>
        <div className="flex flex-col gap-5">
        <div className="flex justify-between">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your first name..."
                    {...field}
                  ></Input>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your last name..."
                    {...field}
                  ></Input>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField control={form.control} name="email" 
        render={({field}) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl>
              <Input placeholder="Enter your email" {...field}/>
            </FormControl>
            <FormMessage/>
          </FormItem>
        )}/>

        <FormField control={form.control} name="username" 
        render={({field}) => (
          <FormItem>
            <FormLabel>Username</FormLabel>
            <FormControl>
              <Input placeholder="Enter your username" {...field}/>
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
        <FormField control={form.control} name="password_confirm" render={({field}) => (
          <FormItem>
            <FormLabel>Confirm Password</FormLabel>
            <FormControl>
              <Input placeholder="Enter your password" {...field}/>
            </FormControl>
            <FormMessage/>
          </FormItem>
        )}/>
        <Button type="submit" className="transition cursor-pointer hover:bg-gray-700">Sign Up</Button>
        </div>
      </form>
    </Form>
  );
}
