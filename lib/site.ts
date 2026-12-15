/** One place for the public address and the text that search results / link previews show. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://study-tracker-green-nine.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "NEET Study Tracker";

// Search results cut titles at ~60 characters and descriptions at ~155.
export const SITE_TITLE = "NEET Study Tracker: Study Log, Planner & Question Bank";
export const SITE_DESCRIPTION =
  "Free NEET UG study tracker: log daily study hours, plan every NCERT chapter, count down to exam day and practise thousands of chapter-wise MCQs.";

/** Shown on the privacy page when set (e.g. "you@example.com"), so people know how to ask about their data. */
export const CONTACT_EMAIL = "";
