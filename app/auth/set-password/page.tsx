import { Suspense } from "react";
import { SetPasswordForm } from "@/components/auth/SetPasswordForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Confirm your email",
  robots: { index: false, follow: false },
};

export default function SetPasswordPage() {
  return (
    <Suspense>
      <SetPasswordForm mode="confirm" />
    </Suspense>
  );
}
