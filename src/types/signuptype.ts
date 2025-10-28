import {z, ZodType} from "zod"

export interface SignUpInput {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  password_confirm: string;
  email: string
}

export const UserSignUpSchema: ZodType<SignUpInput> = z.object({
    firstName: z.string({}).min(1, {message: "First name is too short"}),
    lastName: z.string().min(1, {message: "Last name is too short."}),
    username: z.string().min(5, { message: "Username is at least 5 characters."}),
    password: z.string().min(8, { message: "Password is too short."}),
    email: z.string().email(),
    password_confirm: z.string().min(8, {message: "Please re-input your password."})
}).refine((data) => data.password === data.password_confirm, {
    message: "Please enter matching passwords.",
    path: ["password_confirm"]
})