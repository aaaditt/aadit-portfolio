import { PROJECTS, TOP_WORK, type Project } from "./projects";
import { SECTIONS, type Section } from "./sections";

/** One stop on the guided tour: where the camera goes, and what is said there. */
export type TourStop = { href: string; title: string; text: string };

const section = (id: Section["id"]) => SECTIONS.find((s) => s.id === id)!;
const sectionStop = (id: Section["id"]): TourStop => ({ href: section(id).href, title: section(id).title, text: section(id).blurb });
const projectStop = (p: Project): TourStop => ({ href: `${section(p.section).href}/${p.id}`, title: p.title, text: p.blurb });
const leadOf = (id: Section["id"]) => PROJECTS.find((p) => p.section === id && p.lead)!;

/**
 * "Let's go through my portfolio": a walk round the valley, place by place. Each place, then its
 * best work (the lead project, and in Code the top three), ending at About to say hello. Every
 * line is read from the content files, so the tour never says anything the pages do not.
 */
export function tourStops(): TourStop[] {
  const top = TOP_WORK.map((id) => PROJECTS.find((p) => p.id === id)!).filter((p) => p.section === "code");
  return [
    { href: "/", title: "Welcome to the valley", text: "This valley is my portfolio: each place holds one kind of work. I'll walk you round it, one stop at a time." },
    sectionStop("design"),
    projectStop(leadOf("design")),
    sectionStop("code"),
    ...top.map(projectStop),
    sectionStop("events"),
    projectStop(leadOf("events")),
    { href: "/about", title: "That's the tour", text: "Here's who I am and how to reach me. Ask me anything, or look around the valley on your own." },
  ];
}
