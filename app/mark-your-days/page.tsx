import { PageShell } from "@/components/ui/PageShell";
import { MarkYourDaysSection } from "@/components/mark-your-days/MarkYourDaysSection";
import { DashboardBackground } from "@/components/dashboard/DashboardBackground";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mark Your Days",
  robots: { index: false, follow: false },
};

export default function MarkYourDaysPage() {
  return (
    <DashboardBackground>
      <PageShell wide>
        <MarkYourDaysSection />
      </PageShell>
    </DashboardBackground>
  );
}
