import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Create your free account",
  description:
    "Sign up free to save your NEET UG study log, chapter progress and quiz results to your account and keep them in sync on every device.",
  alternates: { canonical: "/signup" },
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
