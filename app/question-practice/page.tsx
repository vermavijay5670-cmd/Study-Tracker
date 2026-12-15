import { PageShell } from "@/components/ui/PageShell";
import { QuestionPracticeSection } from "@/components/question-practice/QuestionPracticeSection";
import { DashboardBackground } from "@/components/dashboard/DashboardBackground";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Question Practice",
  robots: { index: false, follow: false },
};

export default function QuestionPracticePage() {
  return (
    <DashboardBackground>
      <PageShell wide>
        <QuestionPracticeSection />
      </PageShell>
    </DashboardBackground>
  );
}
