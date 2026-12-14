"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export interface LoginState {
  error?: string;
}

export async function loginAction(
  _prevState: LoginState | undefined,
  formData: FormData
): Promise<LoginState> {
  const email = formData.get("email");
  const password = formData.get("password");
  const callbackUrl = (formData.get("callbackUrl") as string | null) || "/admin";

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: callbackUrl,
    });
    return {};
  } catch (error) {
    // signIn() throws a special NEXT_REDIRECT "error" on success — it must
    // be rethrown so Next.js can actually perform the redirect. Only a
    // genuine AuthError (bad credentials, rate limit) should be turned
    // into a form error instead.
    if (error instanceof AuthError) {
      if (error.type === "CredentialsSignin") {
        return { error: "Incorrect email or password." };
      }
      return { error: error.message || "Something went wrong. Please try again." };
    }
    throw error;
  }
}
