import { PageShell } from "@/components/ui/PageShell";
import { TodaySection } from "@/components/today/TodaySection";
import { TodayBackground } from "@/components/today/TodayBackground";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Today",
  robots: { index: false, follow: false },
};

export default function TodayPage() {
  return (
    <TodayBackground>
      <PageShell wide>
        <TodaySection />
      </PageShell>
    </TodayBackground>
  );
}
