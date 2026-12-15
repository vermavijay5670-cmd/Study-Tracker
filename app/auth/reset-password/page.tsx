import { Suspense } from "react";
import { SetPasswordForm } from "@/components/auth/SetPasswordForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <SetPasswordForm mode="reset" />
    </Suspense>
  );
}
