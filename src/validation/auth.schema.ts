import * as z from "zod";

const loginSchema = z.object({
  email: z
    .string()
    .email({ message: "Please enter a valid email" })
    .min(3, { message: "Email must be at least 3 characters" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" })
    .max(20, { message: "Password must be less than 20 characters" }),
});
const signupSchema = z
  .object({
    name: z.string().min(2, "Name is required"),
    username: z.string().min(3, "Username must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type signupType = z.infer<typeof signupSchema>;

type loginType = z.infer<typeof loginSchema>;

export type { loginType, signupType };
export { loginSchema, signupSchema };
