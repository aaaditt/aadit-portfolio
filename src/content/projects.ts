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
  /** A few short lines on what was built and how, shown in its case file under the blurb. */
  details?: string[];
  /** A video that plays, silent and looping, in place of the cover picture. */
  video?: string;
  /** More pictures for its case file, each with a short caption. */
  gallery?: { src: string; caption: string }[];
  /** "poster": the pictures are tall (posters, stories), so they are shown whole rather than cropped wide. */
  galleryShape?: "poster";
  /**
   * What Aadit himself did, for a team project: interviewers always ask. A draft line (`myPartDraft`)
   * shows only in local development, tagged, until he confirms it; the live site leaves it out.
   */
  myPart?: string;
  myPartDraft?: boolean;
  /**
   * How it went, for the projects worth reading closely: the problem, the decisions, what did not
   * work, and what comes next. Each line comes from the project's own report or README.
   */
  story?: { problem: string; decisions: string; failed: string; next?: string };
  /** A line that must be shown with it, such as a disclaimer. */
  notice?: string;
  /** Without it, he simply works at the exhibit. */
  show?: Show;
};

/**
 * Every project, real, from Aadit's Atlas profile. The first three of each section stand at its
 * exhibits in the world, left to right; the rest are on its wall. Each section shows up to eight.
 */
export const PROJECTS: Project[] = [
  {
    id: "posters",
    section: "design",
    title: "Posters for IEEE BPDC",
    blurb: "Posters, stories and covers for IEEE BPDC's hackathons, workshops and conference, made in Canva.",
    outcome: "The look of a year of club events: hackathons, a datathon, a guidebook, conference proceedings and festival greetings.",
    role: "Designer, on the creative team",
    team: "IEEE BPDC creative team",
    status: "Shipped",
    tools: ["Graphic design", "Canva", "Typography"],
    year: 2026,
    event: "IEEE Student Branch, BITS Pilani Dubai",
    gallery: [
      { src: "/work/posters/voice-heist.jpg", caption: "AI Voice Heist: can you talk your way past an LLM guard? A case-file poster for a stall." },
      { src: "/work/posters/campusops.jpg", caption: "CampusOps Hackathon, an Instagram story." },
      { src: "/work/posters/datathon-workshop.jpg", caption: "Datathon visualisation workshop: plot it, prove it, win it." },
      { src: "/work/posters/datathon-winners.jpg", caption: "Datathon winners post." },
      { src: "/work/posters/researchx.jpg", caption: "ResearchX guidebook cover." },
      { src: "/work/posters/mosicom.jpg", caption: "Proceedings cover for MoSICom 2025, an IEEE international conference." },
      { src: "/work/posters/marketing-team.jpg", caption: "Introducing the IEEE marketing team, as a wall of film posters." },
      { src: "/work/posters/holi.jpg", caption: "Holi greeting, 2026." },
    ],
    galleryShape: "poster",
    links: [],
    cover: "/work/posters.jpg",
    colours: ["#f2a33a", "#14213d", "#f4efe2"],
    lead: true,
    show: {},
  },
  {
    id: "jacket-studio",
    section: "design",
    title: "Jacket Studio",
    blurb: "A browser tool for designing club jackets: draw the flat print panels, see them live on a 3D jacket.",
    outcome: "Built for IEEE BPDC: a Bézier pen, shape tools and apparel type, with print-ready export.",
    role: "Designer and developer",
    team: "For IEEE BPDC",
    status: "Shipped",
    tools: ["UI design", "three.js", "Typography", "TypeScript"],
    year: 2026,
    event: "IEEE BPDC Student Chapter",
    highlights: [{ value: "2D + 3D", label: "panels drawn flat, seen on the jacket" }],
    links: [{ label: "Code", href: "https://github.com/aaaditt/3d-editor" }],
    cover: "/work/jacket-studio.jpg",
    colours: ["#1b2745", "#f2f0ea", "#e8562a"],
    show: {},
  },
  {
    id: "trip-planner",
    section: "design",
    title: "Trip Planner",
    blurb: "A shared trip planner: everyone votes on places, the favourites rise, and a calendar turns them into days.",
    outcome: "Built for a family trip to Georgia: every place in one list, live votes, a ranking of what most people want, and a drag-and-drop calendar.",
    role: "Designer and developer",
    team: "Solo build, for a family trip",
    status: "Shipped",
    tools: ["Next.js", "React", "Supabase", "UI design"],
    year: 2026,
    highlights: [
      { value: "Live", label: "votes: everyone sees each other's picks at once" },
      { value: "10", label: "regions of Georgia, each with its places" },
    ],
    details: [
      "Planning a holiday with family or friends is hard: which dates, where to go, what to do each day. This puts it all in one place.",
      "Add every place you might go. Everyone votes want to go, maybe or skip, rates and comments; a consensus page ranks what most people want, filtered by region or tag.",
      "A calendar then takes the winners: drag places onto days, stretch them to set how long, and slot in the drives between. It saves live for everyone.",
      "Made for Georgia, but nothing in it is tied to one country.",
    ],
    gallery: [
      { src: "/work/trip-planner/consensus.jpg", caption: "Group consensus: places ranked by how many people want to go." },
      { src: "/work/trip-planner/calendar.jpg", caption: "The calendar: drag places onto days; the route draws itself." },
    ],
    links: [
      { label: "Live site", href: "https://trip-self-six.vercel.app" },
      { label: "Code", href: "https://github.com/aaaditt/georgia-trip" },
    ],
    cover: "/work/trip-planner.jpg",
    colours: ["#8e2350", "#f4efe8", "#c98a4b"],
    show: {},
  },
  {
    id: "minecraft-blueprint",
    section: "design",
    title: "Minecraft Blueprint",
    blurb: "Turns photos of real buildings into Minecraft builds with Claude Vision, then lets you edit them in 3D.",
    outcome: "Maps real materials onto 578 Minecraft blocks, renders 20,000+ blocks at 60fps, and exports builds ready to place in the game.",
    role: "Designer and developer",
    team: "Solo",
    status: "Prototype",
    tools: ["Next.js", "Three.js", "Claude API", "TypeScript"],
    year: 2026,
    highlights: [
      { value: "578", label: "Minecraft blocks real materials are matched to" },
      { value: "20,000+", label: "blocks drawn at 60fps" },
    ],
    details: [
      "Upload photos of a building; Claude Vision reads its shape and materials and returns a block-by-block build.",
      "Edit it in a 3D studio (paint, erase, fill, rotate, mirror), slice it layer by layer, then export to Litematica, a layer-by-layer guide, or a materials list.",
    ],
    links: [{ label: "Code", href: "https://github.com/aaaditt/minecraft-schematic-maker" }],
    cover: "/work/minecraft-blueprint.jpg",
    colours: ["#3ddc84", "#12131f", "#a0703c"],
    show: {},
  },
  {
    id: "demotape",
    section: "design",
    title: "demotape",
    blurb: "Feature demo videos written as code: Playwright performs the flow, the pipeline cuts, captions and posts it.",
    outcome: "One command turns a short script into a captioned demo with click rings and zooms, posted to the pull request.",
    role: "Designer and developer",
    team: "Solo",
    status: "Prototype",
    tools: ["TypeScript", "Playwright", "Remotion", "FFmpeg"],
    year: 2026,
    details: [
      "You describe the steps; Playwright performs them on the real app while recording, and notes every click and when it happened.",
      "Because the pipeline knows each action, cuts land on actions and click rings sit where the pointer was. Each chapter lasts as long as its caption takes to read.",
      "The demo lives next to the feature as code, so when the interface changes you re-run it instead of re-recording.",
    ],
    video: "/work/demotape.mp4",
    links: [{ label: "Code", href: "https://github.com/aaaditt/video-editor" }],
    cover: "/work/demotape.jpg",
    colours: ["#7c3aed", "#111111", "#facc15"],
    show: {},
  },
  {
    id: "caldr",
    section: "design",
    title: "Caldr",
    blurb: "The launch site and design system for Caldr, an AI calendar that brings tasks, tools and time together.",
    outcome: "A launch page with an early-access sign-up, built on its own design system.",
    role: "Designer and developer",
    team: "Solo",
    status: "Shipped",
    tools: ["Web design", "Next.js", "TypeScript"],
    year: 2026,
    links: [
      { label: "Live site", href: "https://caldr-eight.vercel.app" },
      { label: "Code", href: "https://github.com/aaaditt/caldr" },
    ],
    cover: "/work/caldr.jpg",
    colours: ["#22d3ee", "#ffffff", "#7c5cff"],
    show: {},
  },
  {
    id: "portfolio-world",
    section: "design",
    title: "This portfolio",
    blurb: "A voxel valley in the browser, where each place builds its own show from a project's data.",
    outcome: "Five places in one valley, a walking character, day and night, and music composed live in the browser, with no audio files.",
    role: "Designer and developer",
    team: "Solo",
    status: "Shipped",
    tools: ["Next.js", "three.js", "Web Audio", "TypeScript"],
    year: 2026,
    highlights: [
      { value: "5", label: "places in one valley" },
      { value: "0", label: "audio files: the music is generated" },
    ],
    details: [
      "The world is drawn as instanced voxel blocks in three.js, rising out of a lake in a custom shader as the site opens.",
      "The music and sounds are synthesised live with the Web Audio API: chord progressions, drums and a melody, faster by day than by night.",
      "Every show is built from the project's data, the camera reframes around whatever the page covers, and 170+ automated tests cover the rules behind it.",
    ],
    links: [{ label: "Code", href: "https://github.com/aaaditt/aadit-portfolio" }],
    cover: "/work/portfolio-world.jpg",
    colours: ["#e8c15a", "#9fd3e6", "#9bbf4f"],
    show: {},
  },
  {
    id: "meccha-campus",
    section: "code",
    title: "Meccha Campus",
    blurb: "The viral Meccha Chameleon idea, played on our own campus: paint yourself into 360° photos and hide.",
    outcome: "193 students hid and hunted across our campus for 36 hours: 683 hunts and 11,251 characters found.",
    role: "Solo designer and developer, and the event's tech lead",
    team: "Solo build, for ACM BPDC",
    status: "Shipped",
    tools: ["React 19", "Node.js", "PostgreSQL", "Three.js", "Insta360 360° photos", "Google sign-in"],
    year: 2026,
    event: "ACM BPDC, 6 and 7 October 2026",
    highlights: [
      { value: "193", label: "students made a character and hid on campus" },
      { value: "11,251", label: "characters found across 683 hunts" },
      { value: "7", label: "real campus spots, shot in 360° on an Insta360" },
      { value: "22", label: "players came back for 10 or more hunts" },
    ],
    details: [
      "Inspired by the viral game Meccha Chameleon, with our own artwork. I photographed seven real places on campus in 360° with an Insta360 camera, from the front gate to the mechanical lab, and stitched them into panoramas you drag, or tilt your phone, to look around.",
      "Everyone played both sides. To hide, you made a character and painted a small figure in a built-in paint studio until it blended into the photo. To hunt, you searched everyone else's spots and shot what you found: ten minutes, three wrong shots, and a new hunt every hour.",
      "The hourly hunts kept the campus playing for two days: about four hunts per hunter, 22 people back ten times or more, and one player who found 161 of about 174 hidden characters. A final reveal showed every hiding spot, and everyone you missed glowed red.",
      "Built solo in 2.5 weeks: university-only Google sign-in, server-checked shots and anti-cheat, a live organiser dashboard, 127 automated and 26 browser tests, and a load test of 300 players at once.",
      "Afterwards I rebuilt the scoring from the real data, adjusting for how many hunters saw each character, and published a leaderboard with every player's breakdown. I also made the promo video and seven Instagram stories in code, and a real-time 3D follow-up, Meccha Arena.",
    ],
    story: {
      problem: "A game the whole campus could play for two days on their own phones, with nothing to install and only our students let in.",
      decisions: "A new hunt every hour, so people came back across both days instead of playing once at the stall. University-only Google sign-in, and a server that checks every shot, so the leaderboard could be trusted.",
      failed: "The first ranking favoured characters hidden in busy spots, and the first leaderboard did not show the two numbers behind each score, so the order looked wrong. I rebuilt the scoring from the real data and showed hiding + hunting = overall.",
      next: "Fix and publish the scoring before the event, not after.",
    },
    video: "/work/meccha/promo.mp4",
    gallery: [
      { src: "/work/meccha/hunt.jpg", caption: "The mechanical lab in 360°. Characters are hiding in it: can you see them?" },
      { src: "/work/meccha/reveal.jpg", caption: "The reveal: every character hidden in the same view, shown in red." },
      { src: "/work/meccha/paint.jpg", caption: "Paint-to-hide: a figure painted to match the wall it hides on." },
      { src: "/work/meccha/found.jpg", caption: "A hunt on a phone: ten minutes, three wrong shots." },
      { src: "/work/meccha/arena.jpg", caption: "Meccha Arena, the real-time 3D follow-up." },
    ],
    links: [{ label: "Live site", href: "https://meccha-campus.vercel.app" }],
    cover: "/work/meccha-campus.jpg",
    colours: ["#7b4fd6", "#fff1c9", "#c6f36a"],
    lead: true,
    show: {},
  },
  {
    id: "ghost-fleet",
    section: "code",
    title: "Ghost Fleet",
    blurb: "Finds ships in satellite radar and screens the sanctioned shadow-fleet tankers among them.",
    outcome: "Detects ships in satellite radar at 0.991 PR-AUC (97% recall at 98% precision) on 147 unseen scenes, and 0.974 on the independent xView3 set.",
    role: "Developer",
    team: "With Abhishekh Verma",
    status: "Prototype",
    tools: ["Python", "Machine learning", "Maps", "Data visualisation"],
    year: 2026,
    event: "NOVA Hackathon 2026, national Grand Finale",
    highlights: [
      { value: "0.991", label: "PR-AUC on 147 unseen radar scenes" },
      { value: "0.974", label: "PR-AUC on the independent xView3 set" },
      { value: "87%", label: "of radar matches agree with Global Fishing Watch, over 583 images" },
      { value: "300", label: "shadow-fleet tankers screened on the map" },
    ],
    details: [
      "Built with Abhishekh Verma for the NOVA Hackathon 2026, where it reached the national Grand Finale.",
      "The model finds ships in Sentinel-1 radar; the map matches them against public AIS tracking to screen 300 shadow-fleet tankers.",
    ],
    myPart: "I wrote the code: the data pipeline, the radar models and the map.",
    myPartDraft: true,
    story: {
      problem: "Since 2022 a shadow fleet of ageing tankers has kept sanctioned Russian oil moving by changing names, flags and radio identities. Oil traders want to know whether that hidden supply is rising or falling, and where it goes.",
      decisions: "Follow every identity that carries a ship's IMO number, not just its current name, then find each tanker in Sentinel-1 radar from its AIS position. Every model is measured against data it never saw, and every result is published on the site.",
      failed: "A test to tell loaded tankers from empty ones in radar scored 0.47 AUC on unseen ships, a coin toss. It failed the pass mark set in advance, so cargo is shown as unknown instead of guessed. The ship detector is also weaker near shore: 71% recall within 5 km of land.",
    },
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
    id: "groundtruth",
    section: "code",
    title: "GroundTruth",
    blurb: "Reads the day of the week, and the days that break a city's rhythm, from seismic noise alone.",
    outcome: "94.9% median balanced accuracy telling weekdays from weekends across 149 cities, and 83% on cities the model never saw.",
    role: "Designer and developer",
    team: "With Aradhya Gupta and Shraddha Pradeep",
    status: "Shipped",
    tools: ["Python", "Machine learning", "Signal processing", "JavaScript"],
    year: 2026,
    highlights: [
      { value: "94.9%", label: "median balanced accuracy, weekday or weekend, 149 cities" },
      { value: "83%", label: "on cities the model never saw" },
      { value: "96%", label: "the exact weekday, across 33 cities" },
    ],
    myPart: "I built the data pipeline, the models and the interactive site.",
    myPartDraft: true,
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
    highlights: [{ value: "16 Apr", label: "2024 Dubai storm, replayed hour by hour" }],
    details: [
      "The sensors and the flood model are simulated and simplified for now.",
      "Next, I want to make it live: real traffic cameras and live rain data, instead of a replay.",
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
    myPart: "I led the team of eight and was first author of the research paper, presented to CS faculty in May 2025.",
    links: [
      { label: "Live demo", href: "https://ai-ship-chartering.vercel.app" },
      { label: "Code", href: "https://github.com/aaaditt/ai-ship-chartering" },
    ],
    cover: "/work/ship-chartering.jpg",
    colours: ["#1e88c9", "#0c1a2b", "#3ad6a0"],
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
    myPart: "I wrote the code: the routing model, the offline app and the glasses demo.",
    myPartDraft: true,
    story: {
      problem: "Map apps optimise for distance. For a wheelchair user the shortest route is often impassable, even though OpenStreetMap already records kerbs, steps and step-free access, and guidance stops inside stations and wherever the signal drops.",
      decisions: "Score every street for each traveller (wheelchair, cane, low vision) and explain each route in plain words, with a realistic ETA and how far to trust the data. The same model runs on the phone, so a whole day works offline.",
      failed: "The glasses camera is not wired up yet: the phone camera stands in, while audio already reaches the glasses. Crowd reports are self-declared, so they cannot be trusted at scale yet.",
      next: "A native bridge to the glasses camera through Meta's toolkit, device checks for crowd reports, and trip sharing with caregivers.",
    },
    links: [
      { label: "Live site", href: "https://baseera-gules.vercel.app" },
      { label: "Code", href: "https://github.com/aaaditt/basar" },
    ],
    cover: "/work/baseera.jpg",
    colours: ["#e8b04a", "#13303f", "#f4efe2"],
    show: {},
  },
  {
    id: "aerovertex",
    section: "code",
    title: "AeroVertex",
    blurb: "An airport's whole day, run from a database: planes taxi, gates fill and delays spread, live on a map.",
    outcome: "A 24-hour day at one airport compressed into 30 minutes, with every plane and gate read live from a 17-table MySQL database.",
    role: "Developer: simulation engine and map",
    team: "Team of three",
    status: "Prototype",
    tools: ["MySQL", "React", "Node.js", "SVG"],
    year: 2026,
    event: "Database Management Systems course, BITS Pilani Dubai",
    highlights: [
      { value: "30 min", label: "for a full 24-hour airport day" },
      { value: "17", label: "tables, normalised to BCNF" },
    ],
    details: [
      "Rules live in the database: triggers stop two flights taking one gate within 15 minutes, or a plane too big for its gate.",
      "A delay cascades through the rest of that aircraft's day, by a recursive stored procedure.",
      "The map polls the database every 1.5 seconds and animates between answers at 60fps, so the server never sees more than one request a second.",
    ],
    myPart: "I built the simulation engine and the live map: aircraft animation, the ATC console, and the map and ATC endpoints behind them.",
    links: [{ label: "Code", href: "https://github.com/aaaditt/AeroVertex" }],
    cover: "/work/aerovertex.jpg",
    colours: ["#f97316", "#f3f2ee", "#3f3f46"],
    show: {},
  },
  {
    id: "creaseless",
    section: "code",
    title: "Creaseless",
    blurb: "A layout lab, SwiftUI patterns and a code checker for adapting iOS apps to iPhone Duo's two displays and fold.",
    outcome: "Four sample apps in five poses, before and after adapting, and duo-lint, which flags the code Apple asks developers to change.",
    role: "Designer and developer",
    team: "Solo",
    status: "Prototype",
    tools: ["SwiftUI", "JavaScript", "Python"],
    year: 2026,
    highlights: [
      { value: "4", label: "sample apps: mail, chat, maps, shopping" },
      { value: "5", label: "poses each, with the fold animated" },
      { value: "6", label: "SwiftUI 'after' files, from one 'before'" },
    ],
    details: [
      "The layout lab shows each app before and after adapting, with the fold animated and Apple's reserved regions drawn on.",
      "duo-lint flags patterns such as UIScreen.main, orientation checks and fixed iPhone widths. With a 65-second demo and a 71-second pitch video.",
    ],
    notice: "Independent project. Not affiliated with or endorsed by Apple.",
    links: [
      { label: "Demo video", href: "https://github.com/aaaditt/creaseless/blob/main/videos/demo.mp4" },
      { label: "Code", href: "https://github.com/aaaditt/creaseless" },
    ],
    cover: "/work/creaseless.jpg",
    colours: ["#0a84ff", "#f5f5f7", "#1d1d1f"],
    show: {},
  },
  {
    id: "caspr",
    section: "code",
    title: "caspr",
    blurb: "My own Wispr Flow, on local models: hold a key, speak, and clean text appears in any Windows app.",
    outcome: "Local voice dictation for Windows: speech to text on the machine, an optional LLM clean-up pass, typed into whatever has focus.",
    role: "Designer and developer",
    team: "Solo",
    status: "Shipped",
    tools: ["Python", "Whisper", "Electron", "LLMs"],
    year: 2026,
    highlights: [
      { value: "3", label: "speech engines: Whisper, Parakeet or Groq" },
      { value: "Local", label: "by default: audio never leaves the machine" },
    ],
    details: [
      "Push-to-talk or hands-free, per-app tone profiles, a custom dictionary, and spoken self-corrections rewritten into what you meant.",
      "Opt-in screen vision: ask about the window in front of you and hear the answer, run locally through Ollama.",
    ],
    gallery: [{ src: "/work/caspr/settings.jpg", caption: "Settings: push-to-talk key, hands-free mode, AI clean-up and tone." }],
    links: [{ label: "Code", href: "https://github.com/aaaditt/caspr" }],
    cover: "/work/caspr.jpg",
    colours: ["#7c5cff", "#0f1115", "#5eead4"],
    show: {},
  },
  {
    id: "wisteria-chronicles",
    section: "code",
    title: "Wisteria Chronicles",
    blurb: "A Roblox action RPG with a story campaign and PvP, built from code: fighters, techniques and chapters.",
    outcome: "44 playable fighters, 210 techniques and six story chapters so far, with fair PvP where the server checks every hit.",
    role: "Game designer and developer",
    team: "Personal project",
    status: "In progress",
    tools: ["Roblox", "Luau", "Game design"],
    year: 2026,
    highlights: [
      { value: "44", label: "fighters to choose from" },
      { value: "210", label: "techniques, with loadouts and cooldowns" },
      { value: "6", label: "story chapters playable so far" },
    ],
    details: [
      "The server decides damage, cooldowns and rewards, checks every hit, and gives everyone equal stats in PvP.",
      "Keyboard, controller and touch controls, a world map, and a reduced-effects setting.",
    ],
    notice: "A fan project based on Demon Slayer. Not affiliated with its creators.",
    links: [
      { label: "On Roblox", href: "https://www.roblox.com/games/139004028759819" },
      { label: "Code", href: "https://github.com/aaaditt/demon-slayer-roblox" },
    ],
    cover: "/work/wisteria-chronicles.jpg",
    colours: ["#9b7fd4", "#141826", "#e8eef5"],
    show: {},
  },
  {
    id: "csp-solutions",
    section: "events",
    title: "CSP Solutions",
    blurb: "An internship building AI agents for a company's own use, then rehired as a freelance data scientist.",
    outcome: "Shipped two internal AI agents and chose the company's LLMs from a benchmark of 50 open-source models.",
    role: "AI agents intern, Practice School-I",
    team: "CSP Solutions",
    status: "Held",
    tools: ["Python", "pandas", "LLMs", "AI agents"],
    year: 2026,
    event: "June to July 2026; freelance since November 2026",
    highlights: [
      { value: "50", label: "open-source LLMs benchmarked" },
      { value: "2", label: "internal AI agents shipped" },
      { value: "Rehired", label: "as a freelance data scientist" },
    ],
    details: [
      "Built an internal data agent in Python and pandas that answers plain-language questions about company data.",
      "Designed and ran a benchmark of 50 open-source LLMs that decided which models the company uses internally.",
      "Built an internal email AI agent that works with any model provider.",
    ],
    links: [],
    colours: ["#0f766e", "#f1f5f4", "#f59e0b"],
    lead: true,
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
    show: {},
  },
  {
    id: "engineering-graphics-ta",
    section: "events",
    title: "Engineering Graphics lab assistant",
    blurb: "Professional Assistant in the Engineering Graphics lab: helping the lab teacher and solving students' doubts.",
    outcome: "Weekly labs for 30+ students across 5+ core modules, with materials for CAD and geometry.",
    role: "Professional Assistant (PA)",
    team: "BITS Pilani Dubai",
    status: "Held",
    tools: ["Teaching", "CAD", "Technical drawing"],
    year: 2025,
    event: "2025 to 2026",
    highlights: [
      { value: "30+", label: "students helped, weekly" },
      { value: "5+", label: "core modules" },
    ],
    links: [],
    colours: ["#4f86c6", "#f5f3ea", "#27374d"],
    show: { attendance: 30 },
  },
  {
    id: "ieee-creative",
    section: "events",
    title: "IEEE BPDC creative team",
    blurb: "Designs for the club's hackathons, workshops and events through the year: posters, stories and more.",
    outcome: "Creative Executive & Designer this year. Some of the posters are in the Design section.",
    role: "Creative Executive & Designer",
    team: "IEEE Student Branch, BITS Pilani Dubai",
    status: "Held",
    tools: ["Graphic design", "Canva"],
    year: 2026,
    links: [{ label: "See the posters", href: "/design/posters" }],
    colours: ["#00629b", "#f2f1ec", "#f2a33a"],
    show: {},
  },
  {
    id: "bsf-creative",
    section: "events",
    title: "BITS Sports Festival creative team",
    blurb: "Part of the team that made the BITS Sports Festival's posters, its magazine and more.",
    outcome: "Posters and magazine pages for the festival, as one of its creative team.",
    role: "Creative team member",
    team: "BITS Sports Festival (BSF)",
    status: "Held",
    tools: ["Graphic design", "Canva"],
    year: 2025,
    links: [],
    colours: ["#e58f3c", "#27374d", "#ffd27a"],
    show: {},
  },
];

export const projectsIn = (section: string) => PROJECTS.filter((p) => p.section === section);

export const getProject = (section: string, id: string) => PROJECTS.find((p) => p.section === section && p.id === id);

/** A project's links that are ready to follow. Ones marked `soon` are left out, not shown greyed. */
export const liveLinks = (project: Project) => project.links.filter((l) => !l.soon).map(({ label, href }) => ({ label, href }));

/** The three to show someone with a minute to spare, in order: on the home screen and atop the list. */
export const TOP_WORK = ["meccha-campus", "baseera", "ghost-fleet"] as const;

export const topWork = () => TOP_WORK.map((id) => PROJECTS.find((p) => p.id === id)!);

/**
 * A project's "my part" line as this build may show it: a confirmed line always, a draft only in
 * local development (tagged there, so it gets checked), never on the live site.
 */
export function myPartFor(project: Project, dev: boolean): { text: string; draft: boolean } | undefined {
  if (!project.myPart) return undefined;
  if (project.myPartDraft && !dev) return undefined;
  return { text: project.myPart, draft: Boolean(project.myPartDraft) };
}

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
