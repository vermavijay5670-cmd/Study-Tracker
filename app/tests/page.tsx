import { PageShell } from "@/components/ui/PageShell";
import { SubjectWiseTests } from "@/components/subject-tests/SubjectWiseTests";
import { DashboardBackground } from "@/components/dashboard/DashboardBackground";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Subject Tests",
  robots: { index: false, follow: false },
};

export default function TestsPage() {
  return (
    <DashboardBackground>
      <PageShell wide>
        <SubjectWiseTests />
      </PageShell>
    </DashboardBackground>
  );
}
