import { EXHIBITS } from "../world/voxel/exhibitData";
import type { SheetKind, SheetLayout } from "../world/voxel/sheets";

/** The sections that have projects in them. */
export type WorkSection = "design" | "code" | "events";

/** One stage of a design project: a sheet above its easel, and a line about it in the card. */
export type Sheet = {
  kind: SheetKind;
  /** The chip's name. */
  label: string;
  /** What happened at this stage, in a sentence or two. */
  note: string;
  /** A real picture of this stage, in /public (e.g. "/work/<id>/sketch.png"). Until then one is drawn from the project's colours. */
  image?: string;
  /** How many weeks this stage took, if known: printed on its sheet. */
  weeks?: number;
};

/** One working part of a code project: a block of its machine, and a line about it in the card. */
export type Part = {
  /** Lower case, unique within the project. */
  id: string;
  label: string;
  /** What this part does, in a sentence. */
  note: string;
};

/**
 * How the world shows a project when it is opened, built from the project's own facts:
 * - a design project lists the stages it went through, in order, ending on the final piece;
 * - a code project lists its working parts, in the order data flows through them, and what comes out;
 * - an event gives how many people came.
 */
export type Show = {
  sheets?: Sheet[];
  /** How the pictures on the sheets are laid out. */
  layout?: SheetLayout;
  parts?: Part[];
  /** What comes out of the machine's last part, in a few words. */
  result?: string;
  attendance?: number;
};

export type Project = {
  /** Used in the address: /design/<id>. Lower case words joined by hyphens. */
  id: string;
  section: WorkSection;
  title: string;
  /** One line, shown on the card. */
  blurb: string;
  /** What came of it: the result, in one line. Recruiters read this first. */
  outcome: string;
  role: string;
  /** Who it was with: "Solo", "Team of four", a client... */
  team: string;
  status: "Shipped" | "Prototype" | "In progress" | "Held";
  tools: string[];
  year: number;
  /** `soon` shows the button greyed out, for a link that is not ready yet. */
  links: { label: string; href: string; soon?: boolean }[];
  /** A real screenshot for the card, in /public, once there is one. Until then a pixel picture is drawn. */
  cover?: string;
  /** Three colours: they paint the project's exhibit in the world and its pixel thumbnail. */
  colours: [string, string, string];
  /** True for the placeholders. Replace them with real work and drop this flag. */
  sample?: boolean;
  /** The one to look at first in its section: its slot is drawn larger. One per section. */
  lead?: boolean;
  /** Where it was built, when that says something: a hackathon, a programme, a course. */
  event?: string;
  /** Two or three results, each a big number or word and what it means. Shown as tiles. */
  highlights?: { value: string; label: string }[];
  /** Without it, he simply works at the exhibit. */
  show?: Show;
};

/**
 * Every project, in the order their exhibits stand left to right in front of each building.
 * These are placeholders: swap in real work, keeping three per section (one per exhibit).
 */
export const PROJECTS: Project[] = [
  {
    id: "brand-refresh",
    section: "design",
    title: "Brand refresh",
    blurb: "A placeholder for a branding project: logo, colours and type for a small studio.",
    outcome: "A placeholder outcome: the studio's bookings went up after launch.",
    role: "Designer",
    team: "Solo",
    status: "Shipped",
    tools: ["Figma", "Illustrator"],
    year: 2025,
    links: [
      { label: "Case study", href: "/", soon: true },
      { label: "Live", href: "/", soon: true },
    ],
    colours: ["#c8553d", "#e8c15a", "#2f7f79"],
    sample: true,
    lead: true,
    show: {
      layout: "blocks",
      sheets: [
        { kind: "sketch", label: "Sketch", note: "A placeholder note: first ideas on paper, working out what the mark should say." },
        { kind: "wireframe", label: "Layout", note: "A placeholder note: the layout in grey boxes, before any colour got involved." },
        { kind: "palette", label: "Colours", note: "A placeholder note: three colours chosen to feel warm, and to stay readable in print." },
        { kind: "final", label: "Final", note: "A placeholder note: the finished identity, as it went out to the studio." },
      ],
    },
  },
  {
    id: "app-redesign",
    section: "design",
    title: "App redesign",
    blurb: "A placeholder for interface work: reworking a busy app into something calm.",
    outcome: "A placeholder outcome: testers finished tasks faster in the redesign.",
    role: "UI/UX designer",
    team: "Team of three",
    status: "Prototype",
    tools: ["Figma", "Protopie"],
    year: 2025,
    links: [
      { label: "Case study", href: "/", soon: true },
      { label: "Live", href: "/", soon: true },
    ],
    colours: ["#4f86c6", "#e79aa0", "#e3b341"],
    sample: true,
    show: {
      layout: "screen",
      sheets: [
        { kind: "sketch", label: "Sketch", note: "A placeholder note: thumbnail screens on paper, hunting for the calmest flow." },
        { kind: "wireframe", label: "Layout", note: "A placeholder note: every screen in grey, to settle what goes where." },
        { kind: "palette", label: "Colours", note: "A placeholder note: one strong colour for actions, two quiet ones for everything else." },
        { kind: "final", label: "Final", note: "A placeholder note: the finished screens, as they were tested." },
      ],
    },
  },
  {
    id: "poster-series",
    section: "design",
    title: "Poster series",
    blurb: "A placeholder for visual work: a set of event posters in a shared style.",
    outcome: "A placeholder outcome: the posters were used across a whole term of events.",
    role: "Designer",
    team: "Solo",
    status: "Shipped",
    tools: ["Photoshop", "InDesign"],
    year: 2024,
    links: [
      { label: "Case study", href: "/", soon: true },
      { label: "Live", href: "/", soon: true },
    ],
    colours: ["#4f9a4d", "#e58f3c", "#27374d"],
    sample: true,
    show: {
      layout: "poster",
      sheets: [
        { kind: "sketch", label: "Sketch", note: "A placeholder note: small roughs for a whole set, so the posters would read as a family." },
        { kind: "wireframe", label: "Layout", note: "A placeholder note: a shared grid: one big shape, one block of type." },
        { kind: "palette", label: "Colours", note: "A placeholder note: three inks that could be printed cheaply." },
        { kind: "final", label: "Final", note: "A placeholder note: the finished posters, as they went up on the walls." },
      ],
    },
  },
  {
    id: "ship-chartering",
    section: "code",
    title: "AI ship chartering",
    blurb: "A modular AI platform that matches vessels, predicts freight rates and negotiates charters.",
    outcome: "Projected one charterer handling 10x the deals: fixtures in under 30 minutes instead of 4 to 6 hours.",
    role: "Team lead",
    team: "Team of eight",
    status: "Prototype",
    tools: ["Python", "LSTM / ARIMA", "Reinforcement learning", "LLMs"],
    year: 2025,
    event: "BITS Pilani research project, Reliance case study",
    highlights: [
      { value: "30 min", label: "or less per fixture, down from 4 to 6 hours" },
      { value: "80%", label: "smaller chartering teams, projected" },
      { value: "6", label: "AI modules, from matching to compliance" },
    ],
    links: [
      { label: "Live demo", href: "https://ai-ship-chartering.vercel.app" },
      { label: "Code", href: "https://github.com/aaaditt/ai-ship-chartering" },
    ],
    cover: "/work/ship-chartering.jpg",
    colours: ["#1e88c9", "#0c1a2b", "#3ad6a0"],
    lead: true,
    show: {},
  },
  {
    id: "groundtruth",
    section: "code",
    title: "GroundTruth",
    blurb: "Reads the day of the week, and the days that break a city's rhythm, from seismic noise alone.",
    outcome: "A random forest tells weekdays from weekends with 95% median accuracy across 149 cities.",
    role: "Designer and developer",
    team: "Personal project",
    status: "Shipped",
    tools: ["Python", "Machine learning", "Signal processing", "JavaScript"],
    year: 2026,
    highlights: [
      { value: "95%", label: "weekday or weekend, across 149 cities" },
      { value: "96%", label: "the exact weekday, across 33 cities" },
      { value: "76%", label: "of public holidays read as weekends, never trained on them" },
    ],
    links: [
      { label: "Live site", href: "https://groundtruth-seismic.vercel.app" },
      { label: "Video", href: "https://groundtruth-seismic.vercel.app/watch.html" },
      { label: "Code", href: "https://github.com/aaaditt/groundtruth" },
    ],
    cover: "/work/groundtruth.jpg",
    colours: ["#f2efe6", "#111111", "#4f86c6"],
    show: {},
  },
  {
    id: "baseera",
    section: "code",
    title: "Baseera",
    blurb: "A smart-glasses guide for blind, low-vision and wheelchair users that routes by least resistance.",
    outcome: "The on-device model makes the same decisions as the server on 24 of 24 demo legs, offline.",
    role: "Developer",
    team: "Team of two",
    status: "Prototype",
    tools: ["TypeScript", "Maps", "LLMs", "Accessibility"],
    year: 2026,
    event: "Hack After Hours 2026, ACM-W BPDC",
    highlights: [
      { value: "24/24", label: "demo legs: on-device matches the server" },
      { value: "Real", label: "Meta glasses footage in the HUD demo" },
    ],
    links: [
      { label: "Live site", href: "https://baseera-gules.vercel.app" },
      { label: "Code", href: "https://github.com/aaaditt/basar" },
    ],
    cover: "/work/baseera.jpg",
    colours: ["#e8b04a", "#13303f", "#f4efe2"],
    show: {},
  },
  {
    id: "ghost-fleet",
    section: "code",
    title: "Ghost Fleet",
    blurb: "A map-first monitor of sanctioned shadow-fleet oil tankers, from public AIS and radar data.",
    outcome: "Screens 300 shadow-fleet tankers, every one matched to tracking data, 276 with a recent position.",
    role: "Developer",
    team: "Team of two",
    status: "Prototype",
    tools: ["Python", "Machine learning", "Maps", "Data visualisation"],
    year: 2026,
    event: "Nova hackathon",
    highlights: [
      { value: "300", label: "shadow-fleet tankers screened" },
      { value: "276", label: "with a recent position" },
      { value: "−10%", label: "active tankers, last three months" },
    ],
    links: [
      { label: "Live site", href: "https://ghost-fleet.vercel.app" },
      { label: "Pitch video", href: "https://ghost-fleet.vercel.app/watch.html" },
      { label: "Code", href: "https://github.com/aaaditt/ghost-fleet" },
    ],
    cover: "/work/ghost-fleet.jpg",
    colours: ["#e0457b", "#0b0d12", "#9fd3e6"],
    show: {},
  },
  {
    id: "tollgate",
    section: "code",
    title: "Tollgate",
    blurb: "A release gate for AI agent security: attack an agent, patch it, ship only if honest work survives.",
    outcome: "Reports block rate and cost to honest tasks for every defence, and holds back any that cost more than 5% of honest work.",
    role: "Developer",
    team: "Team ÆRYX",
    status: "Prototype",
    tools: ["Python", "AI agents", "Red teaming", "LLMs"],
    year: 2026,
    highlights: [
      { value: "95%", label: "of honest-task completion kept, or the defence does not ship" },
      { value: "6", label: "categories in the attack catalogue" },
    ],
    links: [
      { label: "Live site", href: "https://tollgate-aeryx.vercel.app" },
      { label: "Code", href: "https://github.com/aaaditt/tollgate" },
    ],
    cover: "/work/tollgate.jpg",
    colours: ["#1f6feb", "#f6f8fa", "#e5534b"],
    show: {},
  },
  {
    id: "mirage",
    section: "code",
    title: "Mirage",
    blurb: "Replays Dubai's 16 April 2024 storm hour by hour, turning a rain forecast into street-level action.",
    outcome: "A prototype, on simulated sensors, of flood alerts, pumps and payouts, street by street, as the rain arrives.",
    role: "Developer",
    team: "Team Everglow",
    status: "Prototype",
    tools: ["Python", "Maps", "Data visualisation"],
    year: 2026,
    event: "ThinkAI'26, Microsoft Imagine Cup preliminary",
    highlights: [
      { value: "16 Apr", label: "2024 Dubai storm, replayed hour by hour" },
    ],
    links: [
      { label: "Live site", href: "https://thinkai-mirage.vercel.app" },
      { label: "Code", href: "https://github.com/aaaditt/thinkAI-mirage" },
    ],
    cover: "/work/mirage.jpg",
    colours: ["#ff6b6b", "#10141c", "#4fc3f7"],
    show: {},
  },
  {
    id: "code-autopsy",
    section: "code",
    title: "Code Autopsy",
    blurb: "Paste a GitHub repo, get an architecture map, a bug report and an improvement roadmap.",
    outcome: "A multi-agent Google ADK and Gemini pipeline, deployed on Cloud Run.",
    role: "Developer",
    team: "Solo",
    status: "Prototype",
    tools: ["Google ADK", "Gemini", "Cloud Run", "JavaScript"],
    year: 2026,
    event: "Google Gen AI Academy APAC 2025",
    highlights: [
      { value: "3", label: "reports: architecture, bugs, roadmap" },
    ],
    links: [{ label: "Code", href: "https://github.com/aaaditt/code-autopsy-agent-with-SDK" }],
    colours: ["#4285f4", "#22252b", "#fbbc05"],
    show: {},
  },
  {
    id: "portfolio-world",
    section: "code",
    title: "This portfolio",
    blurb: "A voxel valley in the browser, where each place builds its own show from a project's data.",
    outcome: "Five places, a walking character, day and night, and music generated live in the browser.",
    role: "Designer and developer",
    team: "Solo",
    status: "In progress",
    tools: ["Next.js", "three.js", "Web Audio", "TypeScript"],
    year: 2026,
    highlights: [
      { value: "5", label: "places in one valley" },
      { value: "0", label: "audio files: the music is generated" },
    ],
    links: [{ label: "Code", href: "https://github.com/aaaditt/aadit-portfolio" }],
    cover: "/work/portfolio-world.jpg",
    colours: ["#e8c15a", "#9fd3e6", "#9bbf4f"],
    show: {},
  },
  {
    id: "acm-teach",
    section: "events",
    title: "How AI reads a photo",
    blurb: "An ACM Teach lesson at a school: sixth-graders see how Gemini turns a photo into a decision.",
    outcome: "A 23-minute lesson with six hands-on activities, ending on an app that sorts you into one of nine superheroes.",
    role: "Teacher and builder",
    team: "ACM BPDC",
    status: "Held",
    tools: ["Teaching", "Gemini", "Python", "Colab"],
    year: 2026,
    event: "ACM Teach, a school visit",
    highlights: [
      { value: "23 min", label: "lesson for sixth standard" },
      { value: "6", label: "hands-on activities, from RGB pixels to a classifier" },
      { value: "9", label: "superheroes the app sorts a pose into" },
    ],
    links: [{ label: "The lesson's site", href: "https://teach-dia-s2-hub.vercel.app" }],
    cover: "/work/acm-teach.jpg",
    colours: ["#d8f36a", "#1c2321", "#f2f1ec"],
    lead: true,
    show: {},
  },
  {
    id: "engineering-graphics-ta",
    section: "events",
    title: "Engineering Graphics assistant",
    blurb: "Picked from my year to help teach Engineering Graphics: weekly labs, reviews and teaching models.",
    outcome: "Supported instruction for 30+ students across 5+ core modules, with materials for CAD and geometry.",
    role: "Professional Assistant",
    team: "BITS Pilani Dubai",
    status: "Held",
    tools: ["Teaching", "CAD", "Technical drawing"],
    year: 2025,
    event: "2025 to 2026",
    highlights: [
      { value: "30+", label: "students taught, weekly" },
      { value: "5+", label: "core modules reviewed" },
    ],
    links: [],
    colours: ["#4f86c6", "#f5f3ea", "#27374d"],
    show: { attendance: 30 },
  },
  {
    id: "ieee-bsf-creative",
    section: "events",
    title: "Creative lead, IEEE & BSF",
    blurb: "Posters, rulebooks, websites and campaigns for IEEE and the BITS Sports Festival, and its badminton.",
    outcome: "Visual identity across 10+ events, and badminton run for 50+ inter-university athletes two years running.",
    role: "Creative Executive & Designer",
    team: "IEEE BITS Dubai, BSF",
    status: "Held",
    tools: ["Graphic design", "Canva", "Event coordination"],
    year: 2024,
    event: "2024 to now",
    highlights: [
      { value: "10+", label: "events designed for" },
      { value: "50+", label: "athletes, badminton coordinated" },
      { value: "2", label: "years running at BSF" },
    ],
    links: [],
    colours: ["#e58f3c", "#27374d", "#ffd27a"],
    show: { attendance: 50 },
  },
  {
    id: "meccha-campus",
    section: "events",
    title: "Meccha Campus",
    blurb: "A mobile-first hide-and-seek game set on a virtual campus, built for an ACM BPDC event.",
    outcome: "Players signed in with their BITS Google accounts, picked custom characters and hid in plain sight.",
    role: "Game designer and developer",
    team: "ACM BPDC",
    status: "Held",
    tools: ["JavaScript", "Game design", "Google sign-in"],
    year: 2026,
    event: "ACM BPDC event",
    links: [{ label: "Live site", href: "https://meccha-campus.vercel.app" }],
    cover: "/work/meccha-campus.jpg",
    colours: ["#7b4fd6", "#fff1c9", "#c6f36a"],
    show: {},
  },
  {
    id: "daily-bugle",
    section: "events",
    title: "The Daily Bugle hunt",
    blurb: "A hidden-404 hunt inside a fake, living newspaper site: a challenge at ACM's Spidey Sense stall.",
    outcome: "Can't be brute-forced: the buried page needs an exact case number, 1 in 10,000, different for every player.",
    role: "Game designer and developer",
    team: "ACM BPDC",
    status: "Held",
    tools: ["JavaScript", "HTML/CSS", "Game design"],
    year: 2026,
    event: "Spidey Sense QR arcade, ACM BPDC",
    highlights: [
      { value: "1 in 10k", label: "chance to guess the buried page" },
      { value: "4", label: "versions in one afternoon of playtests" },
    ],
    links: [{ label: "Code", href: "https://github.com/kalyani-2024/spidey-sense" }],
    colours: ["#c8102e", "#f5f0e1", "#1a1a1a"],
    show: {},
  },
  {
    id: "oop-lab-kit",
    section: "events",
    title: "OOP lab exam kit",
    blurb: "ACM Learn: I taught juniors the Java OOP course I took the year before, with a kit for the lab exam.",
    outcome: "Notes, tested solutions and runnable demos for all 10 labs, with a walkthrough and a cheat sheet.",
    role: "Teacher",
    team: "ACM BPDC",
    status: "Held",
    tools: ["Java", "Teaching"],
    year: 2026,
    event: "ACM Learn, Zero to Hero",
    highlights: [{ value: "10", label: "Java labs, each with a tested solution" }],
    links: [{ label: "Code", href: "https://github.com/aaaditt/oops-lab-compre" }],
    colours: ["#e76f00", "#22252b", "#5382a1"],
    show: {},
  },
  {
    id: "cloud-devops-workshop",
    section: "events",
    title: "Cloud & DevOps workshop",
    blurb: "An online ACM BPDC workshop on cloud and DevOps, with the material written up to follow along.",
    outcome: "Ran the session online, with workshop material anyone can work through afterwards.",
    role: "Workshop lead",
    team: "ACM BPDC",
    status: "Held",
    tools: ["Cloud", "DevOps", "Teaching"],
    year: 2026,
    event: "ACM BPDC, online",
    links: [{ label: "Material", href: "https://github.com/aaaditt/acm-cloud-devops-workshop" }],
    colours: ["#2f7f79", "#bfe9ff", "#27374d"],
    show: {},
  },
];

export const projectsIn = (section: string) => PROJECTS.filter((p) => p.section === section);

export const getProject = (section: string, id: string) => PROJECTS.find((p) => p.section === section && p.id === id);

/** A project's links that are ready to follow. Ones marked `soon` are left out, not shown greyed. */
export const liveLinks = (project: Project) => project.links.filter((l) => !l.soon).map(({ label, href }) => ({ label, href }));

/** The one link to offer first, beside the facts. */
export const mainLink = (project: Project) => liveLinks(project)[0];

/** The project an exhibit stands for: the nth exhibit of a section is its nth project. */
export function projectFor(exhibitId: string): Project {
  const exhibit = EXHIBITS.find((e) => e.id === exhibitId)!;
  const nth = EXHIBITS.filter((e) => e.section === exhibit.section).indexOf(exhibit);
  return projectsIn(exhibit.section)[nth];
}

/** The exhibit that stands for a project, if any. */
export function exhibitFor(projectId: string) {
  return EXHIBITS.find((e) => projectFor(e.id).id === projectId);
}

/** The project a page address is about, if it is a project page: /design/<id>. */
export function projectForPath(pathname: string): Project | undefined {
  const [section, id] = pathname.split("/").filter(Boolean);
  return section && id ? getProject(section, id) : undefined;
}

/** The projects either side of this one in its section, wrapping round, and where it falls. */
export function neighbours(project: Project) {
  const list = projectsIn(project.section);
  const i = list.indexOf(project);
  return {
    previous: list[(i + list.length - 1) % list.length],
    next: list[(i + 1) % list.length],
    position: i + 1,
    count: list.length,
  };
}

const KIND_NAMES = { easel: "easel", terminal: "terminal", cart: "cart" } as const;

/** Where a project's exhibit stands in the world, in words: "the middle easel". */
export function whereIs(project: Project): string {
  const exhibit = exhibitFor(project.id);
  if (!exhibit) return "";
  const nth = EXHIBITS.filter((e) => e.section === exhibit.section).indexOf(exhibit);
  return `the ${["left", "middle", "right"][nth]} ${KIND_NAMES[exhibit.kind]}`;
}
