import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter the admin email."),
  password: z.string().min(1, "Enter the admin password."),
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;

export type AdminLoginState = {
  status: "idle" | "error";
  message: string;
  fieldErrors?: Partial<Record<keyof AdminLoginInput, string[]>>;
};

export const initialAdminLoginState: AdminLoginState = {
  status: "idle",
  message: "",
};

export function readAdminLoginFormData(formData: FormData) {
  return {
    email: formData.get("email"),
    password: formData.get("password"),
  };
}
