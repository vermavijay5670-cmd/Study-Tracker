import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${SITE_NAME} stores about you, where it is kept, and how to get it deleted.`,
  alternates: { canonical: "/privacy" },
};

const UPDATED = "December 2026";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0C0D10] px-4 py-12 text-white sm:px-6">
      <article className="mx-auto max-w-[720px]">
        <Link href="/" className="text-[13px] text-[#93C5FD] hover:underline">
          ← Back to {SITE_NAME}
        </Link>
        <h1 className="mt-6 text-[32px] font-semibold leading-tight">Privacy</h1>
        <p className="mt-2 text-[13px] text-white/40">Last updated {UPDATED}</p>

        <p className="mt-6 text-[15px] leading-relaxed text-white/70">
          {SITE_NAME} is a free study tracker for NEET UG students. This page explains, in plain language, what it
          stores and why.
        </p>

        <Section title="What is stored when you create an account">
          <ul>
            <li>Your email address and password. The password is handled by our sign-in provider (Supabase) and is stored in hashed form, not as readable text.</li>
            <li>
              Your tracker data: the name and exam date you enter, hours logged each day, chapter progress and notes,
              daily goals, calendar marks and notes, and your quiz, test and bookmark progress.
            </li>
          </ul>
          <p>This data is saved to a database row that belongs to your account, so it is available on all your devices. Other users can&apos;t read it.</p>
        </Section>

        <Section title="What is kept on your device">
          <p>
            A copy of your tracker data is kept in your browser&apos;s local storage so the app opens fast. The app also saves
            its own icons and images in your browser. When you sign out and your latest changes have been saved to your
            account, the local copy is removed.
          </p>
        </Section>

        <Section title="Cookies and analytics">
          <p>
            Cookies are used to keep you signed in. Page views are counted with Vercel Web Analytics, which gives us
            totals without using tracking cookies. There are no ads, and your data is not sold or shared for marketing.
          </p>
        </Section>

        <Section title="Services that process your data">
          <ul>
            <li>Supabase: sign-in and the database that holds your account and tracker data.</li>
            <li>Vercel: hosting and the page-view statistics above.</li>
          </ul>
        </Section>

        <Section title="Your choices">
          <ul>
            <li>Download everything any time from Settings, then Export data.</li>
            <li>
              To have your account and saved data deleted, ask
              {CONTACT_EMAIL ? (
                <>
                  {" "}
                  at <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#93C5FD] hover:underline">{CONTACT_EMAIL}</a>
                </>
              ) : (
                " the person who runs this site"
              )}
              .
            </li>
          </ul>
        </Section>
      </article>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-9 text-[15px] leading-relaxed text-white/70 [&_a]:underline-offset-4 [&_li]:mt-2 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
      <h2 className="text-[19px] font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}
