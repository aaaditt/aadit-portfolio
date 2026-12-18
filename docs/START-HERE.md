# Start here (for a new session)

Aadit's portfolio is a voxel valley in the browser. It is live at https://www.aaditchandra.com (also https://aadit-portfolio-one.vercel.app), and every push to `main` deploys.

## Where things stand (2026-12-16)

- **All content is real.** No placeholder projects or certificates remain. The source is Aadit's Atlas profile (`C:\Aadit\Atlas`, the `atlas` MCP tools) and his certificates folder (`C:\Aadit\Personal\certificates`).
- **Design, Code and Leadership are "walls".** Each section with `layout: "wall"` in `sections.ts`:
  - shows a wide panel down the right on a wide screen, with tiles holding real screenshots (`public/work/*.jpg`, taken from the live sites) and results as big numbers (`highlights`);
  - opens a project as a case file (`src/ui/ProjectWall.tsx`, `CaseFile.tsx`);
  - frames the world in the space to the left (`wallShift` in `CameraRig.tsx`).
  - Up to 8 per section. Only the first three stand at exhibits in the world.
- **Events became Leadership & teaching** (2026-12-16). A reviewer agent judged Events weak: Aadit mostly competed in hackathons rather than ran events.
  - Retitled **Experience & leadership** (2026-12-16, second pass): the CSP Solutions internship (lead), ACM Teach, the Engineering Graphics assistantship and IEEE/BSF. Meccha Campus moved to the top of Code. The Daily Bugle hunt, the OOP kit, the Cloud workshop, Code Autopsy, freelance graphic design and Mirage were dropped at Aadit's request; caspr and Creaseless were added to Code, and "This portfolio" moved to Design.
  - The id and URL are still `events`; the gate sign reads LEAD.
  - Hackathon builds live in Code, each with its hackathon in `event`.
- **Code's block machine is gone.** Code projects have `show: {}`. `Machine.tsx` and `Lightbox.tsx` remain, unused, until projects carry `parts` or `sheets` again.
- **Certificates:** 14 real ones on AI, Code, Design and Sports shelves in the trophy tent.

## Waiting on Aadit

- EmailJS keys, so the contact form shows. The CV file.
- Optional: real design files (process stages) to bring back the Lightbox, and head counts for teaching sessions to bring back crowds.
- The ShipAI live demo's dashboard never finishes loading, and its deep links (/routes) give 404. This is worth fixing in that repo, since it is the lead project.

## How Aadit likes to work

- **Commits.** Commit and push after every meaningful change.
- **Critic rounds.** Run a critic subagent on design work and act on what it says, in rounds until it signs off.
- **One step at a time.** Each stage or item ends with Aadit looking at it before the next begins. A "go ahead" covers the step asked about, not everything after it.
- **Plain words.** Explain plainly. He is a CS student and designer.

## Running and checking

| Task | Command |
|---|---|
| Dev | `npm run dev -- --port 3210` (it can degrade after hours) |
| Production check | `npm run build`, then `npx next start --port 3217` |
| Checks | `npm test`, `npm run typecheck`, `npm run lint` |

- **Before restarting a server**, stop the old one by its PID: `netstat -ano | grep ":3217 "`, then `taskkill //PID <pid> //F`.
- **Next.js 16** with Cache Components: read `node_modules/next/dist/docs/` before touching routes or metadata (see AGENTS.md).

## Map of the code

| Area | Files |
|---|---|
| Content | `src/content/projects.ts`, `about.ts`, `sections.ts` |
| Pages | `src/app/` (`[section]`, `[section]/[project]`, `about`, `work` for the plain list) |
| Card UI | `src/ui/` (`Sheets.tsx`, `Asks.tsx`, `Contact.tsx`, `ValleyTags.tsx`, `DoorFade.tsx`) |
| World | `src/world/`: the camera in `CameraRig.tsx` (opening flight, section views, landing), light in `DayNight.tsx`, the Stage in `stageRule.ts`, `stageStore.ts` and `show/Stage.tsx` |
| Shows | `src/world/show/` (each with a tested `*Rule.ts`; the design show is `Lightbox.tsx`) |
| Models | `src/world/voxel/models.ts`, terrain in `terrain.ts`, routes in `routes.ts`, the character in `Character.tsx` |
| Shared stores | `overlayState.ts` (`cue`, `caption`, `mailbox`), `pickStore.ts`, `sheetStore.ts`, `tentStore.ts`, `bubbleStore.ts` |
