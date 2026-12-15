import { PageShell } from "@/components/ui/PageShell";
import { StudyLogSection } from "@/components/study-log/StudyLogSection";
import { DashboardBackground } from "@/components/dashboard/DashboardBackground";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Study Log",
  robots: { index: false, follow: false },
};

export default function StudyLogPage() {
  return (
    <DashboardBackground>
      <PageShell wide>
        <StudyLogSection />
      </PageShell>
    </DashboardBackground>
  );
}
