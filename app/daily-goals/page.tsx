import { PageShell } from "@/components/ui/PageShell";
import { DailyGoalsSection } from "@/components/daily-goals/DailyGoalsSection";
import { DashboardBackground } from "@/components/dashboard/DashboardBackground";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daily Goals",
  robots: { index: false, follow: false },
};

export default function DailyGoalsPage() {
  return (
    <DashboardBackground>
      <PageShell wide>
        <DailyGoalsSection />
      </PageShell>
    </DashboardBackground>
  );
}
