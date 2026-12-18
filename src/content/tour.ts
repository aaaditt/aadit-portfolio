import { PROJECTS } from "./projects";
import { SECTIONS } from "./sections";

/** One stop on the guided tour: where the camera goes, and what to look at there. */
export type TourStop = { href: string; title: string; text: string };

const title = (href: string) => {
  const [section, id] = href.split("/").filter(Boolean);
  return id ? PROJECTS.find((p) => p.id === id)!.title : SECTIONS.find((s) => s.href === `/${section}`)!.title;
};

/**
 * "Let's go through my portfolio": a walk round the valley, place by place. Each line says what to
 * look at, not what the card beside it already says, and only points at things the pages really
 * have. The last stop offers the two ways to get in touch.
 */
const STOPS: [href: string, text: string][] = [
  ["/design", "Interfaces I designed and built. Each easel holds one project; pick any to open its case file."],
  ["/design/cairn", "My UXcelerate! 2026 entry. Open Live site to try the guided walkthrough, mission audio and all."],
  ["/code", "Things I've built, one per terminal. The next three are the ones to see first."],
  ["/code/meccha-campus", "Play the promo video in the card, then scroll down for the gallery and how the event went."],
  ["/code/baseera", "Look for 24/24: the routing model on the phone makes the same calls as the server, even offline."],
  ["/code/ghost-fleet", "Scroll to What didn't work: a cargo test failed its pass mark, so the map says unknown instead of guessing."],
  ["/events", "Where I've worked, what I've taught and the roles I hold, one cart each."],
  ["/events/csp-solutions", "My internship building AI agents, which led to being rehired as a freelance data scientist."],
  ["/about", "That's the tour. Ask me anything here, or get in touch below."],
];

export const tourStops = (): TourStop[] => STOPS.map(([href, text]) => ({ href, title: title(href), text }));
