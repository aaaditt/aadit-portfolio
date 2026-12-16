/** A way to reach Aadit. */
export type Contact = {
  id: "email" | "linkedin" | "github";
  label: string;
  /** The address or page. An empty one is not shown. */
  value: string;
};

/**
 * What the About page says. This is Aadit's own content, carried over from his earlier portfolio
 * (lib/content.js there). `sample` is for placeholder text, which must then start "A placeholder".
 */
export const ABOUT: { intro: string; facts: { label: string; text: string }[]; sample: boolean } = {
  intro: "I design and build software, end to end.",
  facts: [
    { label: "Based in", text: "Dubai, UAE" },
    { label: "Studying", text: "Computer Science at BITS Pilani Dubai" },
    { label: "Roles", text: "Freelance data scientist at CSP Solutions, after interning there on AI agents; Technical Executive at ACM BPDC; Creative Executive for IEEE and the BITS Sports Festival; freelance graphic designer since 2023" },
    { label: "Focus", text: "AI agents and data systems, full-stack and real-time web apps, and product design" },
  ],
  sample: false,
};

export const CONTACTS: Contact[] = [
  { id: "email", label: "Email", value: "work.aadit@gmail.com" },
  { id: "linkedin", label: "LinkedIn", value: "https://linkedin.com/in/aadit-chandra" },
  { id: "github", label: "GitHub", value: "https://github.com/aaaditt" },
];

/** The contacts that have been filled in. */
export const contactsReady = () => CONTACTS.filter((c) => c.value !== "");

/** Where a contact leads: a new message for email, its page otherwise. */
export const contactHref = (contact: Contact) => (contact.id === "email" ? `mailto:${contact.value}` : contact.value);

/** How he introduces himself: who he is, where, and what he works on. Kept to his work. */
export const STORY = [
  "I'm Aadit, a Computer Science student at BITS Pilani Dubai. I design and build software end to end: AI agents, data tools and real-time apps that real people use.",
  "I'm based in Dubai, UAE. I work as a freelance data scientist at CSP Solutions, where I first interned building AI agents, and as Technical Executive at ACM BPDC I build and run the tech behind campus events.",
  "What drives me is shipping: taking an idea from a sketch to something people use, measuring how it does, and making it better. This portfolio is that work, one place in the valley at a time.",
];

/** A CV to hand over, as a file in /public (for example "/aadit-cv.pdf"). Empty until there is one. */
export const CV = "";

export type AskId = "who" | "where" | "done" | "earned" | "reach" | "cv";

/** A question a visitor can put to him at the camp. */
export type Ask = {
  id: AskId;
  /** The question, as written on its chip. */
  chip: string;
  /** What he says in his speech bubble: a few words. */
  says: string;
  /** The fuller answer, which he speaks in the dialogue box, a page at a time. */
  answer: string;
};

const ASKS: Ask[] = [
  { id: "who", chip: "Who are you?", says: "Pull up a log.", answer: `${STORY[0]} ${STORY[2]}` },
  { id: "where", chip: "Where are you based?", says: "Read the sign!", answer: STORY[1] },
  {
    id: "done",
    chip: "What have you done?",
    says: "It's all down there.",
    answer: "Design, code, and my work and leadership. Each has its own place in the valley, and a beam of light shows how much is there: pick one to go and look.",
  },
  {
    id: "earned",
    chip: "What have you earned?",
    says: "Come inside!",
    answer: "Welcome in! My certificates are framed on this wall, and my medals hang beside them. Pick any frame to read it up close.",
  },
  { id: "reach", chip: "How do I reach you?", says: "Leave me a note!", answer: "Email is the quickest way to reach me. I'm on LinkedIn and GitHub too, or leave me a note in the card and it'll land in my mailbox." },
  { id: "cv", chip: "Can I see your CV?", says: "It's in the tent.", answer: "Here it is, fresh from the tent." },
];

/** The questions on offer. The CV one waits until there is a CV. */
export const asks = () => ASKS.filter((a) => a.id !== "cv" || CV !== "");

/**
 * A certificate: a course, a sports award, a hackathon or event, or any other kind. Each has its
 * place inside the camp's tent: framed on the certificate wall, or hung on the medal wall (see trophyRule.ts).
 */
export type Credential = {
  id: string;
  title: string;
  /** Who gave it. */
  from: string;
  /** When: "2025", or "2024 to 2028, in progress". */
  when: string;
  /**
   * Its kind: "course", "sport" and "event" have objects of their own (a scroll, a medal, a
   * badge). Any other kind gets its own shelf of framed certificates, named after the kind.
   */
  kind: string;
  /** A page that proves it, such as a Coursera verify link. */
  link?: string;
  /** A picture of the certificate itself, in /public/certs. With one it is framed on the certificate wall; without, it hangs as a medal. */
  image?: string;
  /** For a medal: which colour it is. */
  medal?: "gold" | "silver" | "bronze";
  /** True for placeholders, whose title must then start "A placeholder". */
  sample?: boolean;
};

/**
 * Aadit's real certificates, from C:\Aadit\Personal\certificates (and the badminton results in
 * his Atlas profile). Newest first within each kind; the kinds' shelves stand in the order below.
 */
export const CREDENTIALS: Credential[] = [
  { id: "google-ai-professional", kind: "ai", title: "Google AI Professional Certificate (7 courses)", from: "Google, on Coursera", when: "March 2026", link: "https://www.credly.com/go/b9epHuVW", image: "/certs/google-ai-professional.jpg" },
  { id: "anthropic-ai-fluency", kind: "ai", title: "AI Fluency for Students", from: "Anthropic", when: "2026", image: "/certs/anthropic-ai-fluency.jpg" },
  { id: "vanderbilt-prompt-engineering", kind: "ai", title: "Prompt Engineering for ChatGPT", from: "Vanderbilt University, on Coursera", when: "December 2025", link: "https://coursera.org/verify/0SJDMM93NJJ7", image: "/certs/vanderbilt-prompt-engineering.jpg" },
  { id: "notion-ai", kind: "ai", title: "Notion AI for Beginners: Design a Product Launch", from: "Coursera Project Network", when: "March 2025", link: "https://coursera.org/verify/RKZ46XGDYXOV", image: "/certs/notion-ai.jpg" },
  { id: "google-python", kind: "code", title: "Crash Course on Python", from: "Google, on Coursera", when: "April 2026", link: "https://coursera.org/verify/JWBR5UV8STMW", image: "/certs/google-python.jpg" },
  { id: "nvidia-networking", kind: "code", title: "Introduction to Networking", from: "NVIDIA, on Coursera", when: "March 2026", link: "https://coursera.org/verify/DV1ARCVI8X8J", image: "/certs/nvidia-networking.jpg" },
  { id: "meta-frontend", kind: "code", title: "Introduction to Front-End Development", from: "Meta, on Coursera", when: "July 2025", link: "https://coursera.org/verify/G77WQT7QHFXW", image: "/certs/meta-frontend.jpg" },
  { id: "figma-framer-portfolio", kind: "design", title: "Design, Build & Publish your Portfolio with Figma & Framer", from: "Skillshare, on Coursera", when: "March 2026", link: "https://coursera.org/verify/DQ6QG146J3JR", image: "/certs/figma-framer-portfolio.jpg" },
  { id: "canva-linkedin-3d", kind: "design", title: "Graphic Design: Pop your LinkedIn with 3D Effect using Canva", from: "Coursera Project Network", when: "March 2026", link: "https://coursera.org/verify/6STHDSXDHB2S", image: "/certs/canva-linkedin-3d.jpg" },
  { id: "canva-resume", kind: "design", title: "Build a Professional Resume using Canva", from: "Coursera Project Network", when: "February 2026", link: "https://coursera.org/verify/UMZE4JR55HMH", image: "/certs/canva-resume.jpg" },
  { id: "google-ux-foundations", kind: "design", title: "Foundations of User Experience (UX) Design", from: "Google, on Coursera", when: "February 2026", link: "https://coursera.org/verify/XME62UUMPKTV", image: "/certs/google-ux-foundations.jpg" },
  { id: "badminton-university", kind: "sport", title: "Inter-University Badminton Medals", from: "BITS Pilani Dubai", when: "2024" },
  { id: "badminton-state", kind: "sport", title: "State-Level Badminton Player, Maharashtra", from: "Maharashtra", when: "2019" },
  { id: "badminton-district", kind: "sport", title: "District-Level Badminton Player, Raigad", from: "Raigad district", when: "2019" },
];

/** A club or standing role: one banner on a pole beside the stage at the Grounds. */
export type Club = {
  id: string;
  name: string;
  role: string;
  when: string;
  /** The banner's colour. */
  colour: string;
  /** True for placeholders, whose name must then start "A placeholder". */
  sample?: boolean;
};

export const CLUBS: Club[] = [
  { id: "acm", name: "ACM BPDC", role: "Technical Executive", when: "2026 to now", colour: "#1e88c9" },
  { id: "ieee", name: "IEEE BITS Dubai", role: "Creative Executive", when: "2024 to now", colour: "#4f86c6" },
  { id: "bsf", name: "BITS Sports Festival", role: "Creative Executive, badminton", when: "2024 to now", colour: "#e58f3c" },
];
