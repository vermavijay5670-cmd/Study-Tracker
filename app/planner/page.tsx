import { PageShell } from "@/components/ui/PageShell";
import { PlannerSection } from "@/components/planner/PlannerSection";
import { DashboardBackground } from "@/components/dashboard/DashboardBackground";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Planner",
  robots: { index: false, follow: false },
};

export default function PlannerPage() {
  return (
    <DashboardBackground>
      <PageShell wide>
        <PlannerSection />
      </PageShell>
    </DashboardBackground>
  );
}
