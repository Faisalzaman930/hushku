import type { Metadata } from "next";
import HelpArticle from "../../components/HelpArticle";

const TITLE = "Care Team: Share a Pet’s Care, Step by Step";
const DESC =
  "How to invite your partner, family or sitter to your pet’s Care Team in Hushku, choose Care Manager or Caregiver, send a reminder, and remove someone.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://hushku.app/help-center/care-team" },
  openGraph: { title: TITLE, description: DESC, type: "article", url: "https://hushku.app/help-center/care-team", images: [{ url: "https://hushku.app/og.png", width: 1200, height: 630, alt: "Hushku: every pet app, one quiet place" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

export default function Page() {
  return (
    <HelpArticle
      slug="care-team"
      tour="care-team"
      title="Care Team"
      lead="Share your pet’s day with the people who help look after them. Everyone sees the same checklist, records and reminders, with who did what."
      sections={[
        {
          id: "invite",
          title: "Invite someone",
          body: "Only the pet’s owner can invite people. The person you invite needs a Hushku account.",
          steps: [
            "On Home, scroll to Care Team and tap it.",
            "Tap the + at the top right.",
            "Search by name or username and tap the person.",
            "Choose a role: Care Manager or Caregiver. Tap Compare roles to see what each can do.",
            "Tap Send Invite. They’ll get a notification to accept or decline.",
          ],
        },
        {
          id: "roles",
          title: "Roles",
          bullets: [
            "Owner: manages the pet and the team, and can invite, cancel or remove people.",
            "Care Manager: everything a Caregiver can do, plus adding and editing tasks, reminders and health records, and assigning tasks.",
            "Caregiver: sees the care plan and health records, completes tasks, logs activities and gets reminders.",
          ],
        },
        {
          id: "accept",
          title: "Accept an invite",
          steps: ["Open Notifications from the bell on Home.", "Find the invite, for example “Jess invited you to help care for Pepper.”", "Tap Accept. The pet now appears in your pet switcher at the top of Home."],
        },
        {
          id: "together",
          title: "Care together",
          body: "Tick off tasks in Care Tasks and use Quick Logs for meals, water, walks and potty breaks. Completed tasks show who did them, and changes appear on everyone’s phone straight away.",
        },
        {
          id: "remind",
          title: "Remind someone about a task",
          steps: ["On Home, tap the bell next to a task in Care Tasks.", "Choose who to remind.", "Tap Send Reminder. They get a push notification, and the bell gives a little shake to confirm."],
        },
        {
          id: "manage",
          title: "Remove someone or cancel an invite",
          body: "Open Care Team from Home. As the owner, tap ⋯ next to a member to change their role or remove them, or next to an invite to cancel it.",
          note: "Each pet has its own care team. Adding someone to your dog’s team doesn’t give them access to your other pets.",
        },
        {
          id: "notifications",
          title: "Notifications",
          body: "Care reminders and Care team notifications each have their own switch in Settings, under Notifications.",
        },
      ]}
      faqs={[
        { q: "Does it cost anything to add people?", a: "No. Hushku is free, and so is adding people to a care team." },
        { q: "Can a Caregiver or Care Manager invite other people?", a: "No. Only the owner can invite, cancel invites or remove members." },
        { q: "Can I be on more than one care team?", a: "Yes. Every pet you help with appears in your pet switcher on Home." },
      ]}
    />
  );
}
