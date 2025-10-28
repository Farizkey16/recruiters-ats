import {z, ZodType} from "zod"

export interface SignInInput {
  username: string;
  password: string;
  email: string
}

export const UserSignInSchema: ZodType<SignInInput> = z.object({
    username: z.string().min(5, {message: "Username cannot be empty"}),
    password: z.string().min(8, {message: "Password cannot be empty."}),
    email: z.string().email().min(5, {message: "Email cannot be empty."})
})