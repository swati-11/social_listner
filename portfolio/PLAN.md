# Portfolio Build Plan — v0.2

Prepared for Swati Sachdeva · updated 29 Aug 2026, after seeing the real gauravi.design/site-info
Full designed version: see the Artifact shared in chat (same content, presented visually with live design-system swatches and reference thumbnails).

## 0. Working assumptions

- **Update — you pasted the real /site-info page.** This environment still can't reach gauravi.design directly (network policy blocks it), but you pasted the actual content, so §5, §8 and §9 below are now built against her real page, not a guess at the genre. The headline finding: she doesn't use a framework at all — hand-written HTML/CSS, no build step, one `tokens.css` as the single source of truth, one signature interactive moment per page, and an explicit "made with AI, directed by me" disclosure. That's a meaningfully different — and more achievable — tech direction than the Next.js/MDX stack v0.1 proposed. §8 replaces that section entirely. Visuals are still yours, not hers — nothing here copies her palette, her sky, or her copy.
- **Repo:** the plan was to spin up a fresh `swati-11/portfolio` repo, but this session's GitHub integration is scoped to `swati-11/social_listner` only and can't create new repos (403, insufficient integration scope). Building at `/portfolio` in this repo, on branch `claude/portfolio-design-system-xzi1jx`, for now. Once you create an empty `swati-11/portfolio` repo and grant this integration access, migrating is a clean copy.
- **You write the words.** Everything in §6–7 is a framework and a question bank, not drafted copy. I'll structure, edit, and push back on vague claims — the research judgment and the story are yours.

## 1. Principles

- System before pages — tokens and components built once; every new case study after that is assembly, not new design.
- Documented, not just designed — a site-info page explaining typography, stack, and decisions. Process transparency is itself evidence of how you think.
- One case-study skeleton, always — same eight sections, same order, every project.
- Content is data, not layout — case studies live as structured content files; adding project #5 never touches design code.
- Ship thin, then widen — design system + one fully-written case study + about + contact first.

**Four more, borrowed directly from her site-info page:**

- **"Start with the words, not the layout."** Her line, exactly. Every case study starts as the §7 brain-dump — prose first, design second, in service of it.
- **"Hand-write it, keep it flat."** She runs no framework, no bundler, no build step — "no framework to outgrow, no build to break." §8 adopts the same posture.
- **Make one thing sing per page.** Her homepage has exactly one obsessed-over interactive idea (a time-of-day sky), not ten decent ones. §5 proposes yours.
- **"Made with AI, directed by me."** She names Claude as her build partner on the site itself, then draws the line: concept, structure, writing, taste, and every final pixel call are hers. Worth the same disclosure here — see §9.

## 2. Visual direction — reconciling your two references

Your zip contains two aesthetics:

- **Reference A** (`1.jpg`, `7.jpg`, `9.jpg`) — your actual customized content: cream/red hero ("Design Researcher & Frugal Innovator"), a red "Work" section with the real Android Auto case-study framing ("Can AI be trustworthy without showing its work?"), About, "Work with me" footer. Editorial serif headline, nostalgic objects (vintage iMac, notebook, taxi).
- **Reference B** (`home.jpg`, `3.jpg`, `5.jpg`, `8.jpg`) — rust/brown template scaffolding: "this week's highlights," Culture/Moments/Media folders, polaroid collage, mostly stock imagery and placeholder labels ("Culture.jpg"). Reads as an unfinished starter template rather than customized content.

**Recommendation:** build the system on Reference A — it carries your real thesis, real case study, real voice. Keep the editorial serif, the confident red accent, the nostalgic-object motif. Borrow just the polaroid/evidence-tile texture from Reference B for research artifacts inside case studies (sketches, interview stills), used sparingly. Flag it if you actually want the journal-style direction instead — the design system in §4 would shift.

## 3. Site map

- `/` — hero + thesis, 3 featured case studies, about teaser, contact CTA
- `/work` — index of all case studies, filterable by type (voice/multimodal, research method, systems)
  - `/work/[slug]` — case study (the repeatable template, §6)
- `/about` — longer bio, how you work, principles
- `/site-info` — colophon: typography, stack, decisions, build changelog (§9)
- `/contact` — or folded into the footer: email, calendar link, LinkedIn. No form.

## 4. Design system

**Color** (from Reference A): `--paper #F6EEE0` · `--ink #241B16` · `--brick #B72E22` (accent) · `--rust #8B4636` (secondary) · `--sand #E7D9C0` (surface) · `--muted #7A6A57`

**Type:** Display — Fraunces (H1/H2, matches your existing headline weight). Body/UI — Inter. Scale 14/16/20/28/40/64, line-height 1.15–1.35.

**Layout:** 12-column grid, ~1120px max content width, 96–140px vertical rhythm between sections, asymmetric hero matching your existing composition.

**Components built once, reused everywhere:** Nav (pill style), CaseStudyCard, EvidenceTile (the polaroid motif, used sparingly), DecisionLog, PullQuote, ImpactStat, ContactFooter.

**Motion:** restrained — fade/slide-up on section entry, hover-lift on cards. Nothing scroll-jacked.

**Borrowed from her `tokens.css` discipline:** name every scale by role, not by pixel (`--fs-giant / --fs-h1 / --fs-h2 / --fs-h4`); spacing on a strict 8-pt ladder (4·8·16·24·32·48·64); one radius ladder (8·14·18·26); **one** motion easing for the whole site. Same numbers-as-values approach, your own hex codes — this is what keeps case study #5 consistent with #1 without a framework enforcing it.

## 5. One signature element — your version of her sky

Her home page has exactly one obsessed-over interactive idea: a CSS gradient sky that retints by the viewer's actual clock, built from four colour stops and a few blurred, drifting circles — "no canvas, no WebGL, no library, just the browser." The point isn't the sky, it's the discipline: one thing per page, done properly, instead of several done adequately.

**A starting idea for yours — not a final answer:** your Android Auto thesis is "can AI be trustworthy without showing its work?" That question is a UI in waiting — a small dashboard-style dial or waveform on the homepage that you drag between *opaque* and *legible*; as it moves, a simple readout (or a car-dash needle) shifts from a flat "just trust me" state to one that surfaces its reasoning. Same tech ambition as her sky — divs, gradients, one easing curve, a drag listener — but it's your research question made tangible instead of a mood, and it previews the case study before anyone clicks into it.

This is the one part of the plan I'd genuinely like your reaction to before it's built. A different artifact from a different case study works just as well; the constraint is "one," not "this one."

## 6. The repeatable case study framework

Every case study runs the same eight sections, same order:

1. **Snapshot** — role, timeline, team, tools, one-line thesis (metadata, not prose)
2. **The question** — your provocative framing question + why it mattered to the business
3. **Context & constraints** — scale, stakeholders, technical/safety limits
4. **Process & evidence** — methods used, real artifacts, what you did with your own hands
5. **Decisions** — a running log: constraint → options considered → what you chose → why (the credibility section)
6. **Outcome** — what shipped, metrics if available, what changed for users/business
7. **Reflection** — what you'd do differently, what you learned
8. **Next** — link to the next case study + contact CTA

Question bank for §6 (example — Decisions): *What are three real trade-offs you navigated? For each: what did stakeholders want, what did the research show, what did you choose, what did it cost you?*

## 7. Writing process (for you to run per case study)

1. Brain-dump — answer the §6 question bank off-site, no polishing yet
2. Cut to the "so what" — every paragraph should justify why a reader cares
3. Voice pass — first person, active voice, confident without selling, short paragraphs
4. Evidence check — every claim gets one artifact next to it

Target: 600–900 words of running text per case study, plus visuals. I'll edit for structure and clarity once you've drafted; the story stays yours.

## 8. Tech stack — revised to match her actual approach

v0.1 of this plan proposed Next.js + Tailwind + MDX. Now that we've seen her real page, that's the wrong call — she runs no framework at all, and "hand-write it, keep it flat" is one of the four principles we're explicitly borrowing (§1). Revised stack:

| Layer | Choice | Why |
|---|---|---|
| Markup & style | Hand-written HTML + CSS, no framework, no bundler, no build step | Matches her stated approach exactly — "no framework to outgrow, no build to break" |
| Design system | One `tokens.css`, hand-authored, imported by every page | Single source of truth for colour, type, spacing, radius, motion — nothing drifts because there's only one file that can |
| Repeatability | A literal `templates/case-study.html` starting file | No templating engine — I copy it and fill it in per case study, the same way you'd duplicate a Figma component. Easy for you to hand-edit later without touching build tooling |
| Interactivity | A little vanilla JS — "where something needed to move" | Nav state, the §5 signature element, scroll reveals. No React, no state library |
| Hosting | Vercel, static | Same host she uses; free tier, instant previews per push, trivial custom domain later |
| Analytics | Microsoft Clarity or Plausible — anonymised, aggregate, no ad trackers | Same privacy stance her site-info page states outright |
| Stretch: "Ask Swati" | 1–2 small Vercel serverless functions calling the Claude API over your case-study text | She runs the identical feature — a natural fit for you specifically, since it's literally your research domain demonstrated on your own site. Phase 6+, optional |

Trade-off worth naming: no framework means shared nav/footer markup is duplicated across pages by hand rather than imported once — the same trade-off she's made. Since I'm the one keeping the pages in sync, the drift risk that usually carries for a solo hand-editor is much lower here.

## 9. Site-info page — now built on her real structure

Her `/site-info` runs four numbered sections plus a disclosure and a contact close. Same shape here, filled with your system instead of hers:

1. **01 — the stack** — what it's hand-written with, hosted on, set in, and measured by (the §8 table, in prose)
2. **02 — the design system** — your `tokens.css` shown live: colour swatches you can tap to copy (a real, working feature, not a screenshot), the named type scale, the 8-pt spacing ladder, the radius ladder, the one motion easing
3. **03 — the signature element** — whatever we land on from §5, explained the way she explains her sky: the idea, then the two or three lines of CSS/JS that actually carry it
4. **04 — from the ground up** — your version of her process notes (§1's four borrowed principles), in your own words

**Made with AI, directed by me** — her exact framing, worth adopting in spirit: name that Claude Code helped build the site, then draw the line plainly — concept, research, writing, taste, and every final call are yours. For a design researcher's portfolio this isn't just honest, it's on-thesis: you study how people calibrate trust in AI systems, and your own site's colophon is a small, credible demonstration of exactly that.

This page does double duty: it's meta-evidence of design-systems thinking for anyone evaluating you as a researcher, next to the work that proves the same thing.

## 10. Phased roadmap

- **Phase 0** — this plan (done, pending your sign-off on §2, §5 and §11)
- **Phase 1** — design system: `tokens.css`, hand-written nav/footer partials, deployed skeleton
- **Phase 2** — case study template: build `templates/case-study.html` from the §6 framework — a real file to copy per project, not a templating engine
- **Phase 3** — you write case study #1 (Android Auto) using §6–7; I assemble it from the template
- **Phase 4** — About, Contact, Site-info pages — Site-info follows the §9 structure
- **Phase 5** — case studies #2–3 (repeat: you write, I assemble)
- **Phase 6** — polish + stretch: accessibility, performance, responsive QA, meta/OG tags; "Ask Swati" assistant if still wanted
- **Phase 7** — launch: custom domain, privacy-respecting analytics, link from resume/LinkedIn

## 11. What I need from you next

- [ ] Confirm — or override — the visual-direction call in §2
- [ ] React to the §5 signature-element idea — run with it, swap it, or drop the feature for v1
- [ ] Your case study list: title + one-line thesis for each (Android Auto is clearly #1)
- [ ] Any real outcome metrics you can share for case study #1
- [ ] Contact: email + links only, or a form?
- [ ] Want the "Ask Swati" assistant (§8), or skip it for v1?
- [ ] Say "go" on Phase 1 — I'll scaffold the hand-written skeleton + `tokens.css` at `/portfolio` in social_listner (or in a fresh repo, once you create one and grant access)
