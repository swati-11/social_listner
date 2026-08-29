# Portfolio Build Plan — v0.1

Prepared for Swati Sachdeva · 29 Aug 2026
Full designed version: see the Artifact shared in chat (same content, presented visually with live design-system swatches and reference thumbnails).

## 0. Working assumptions

- **Couldn't reach gauravi.design or the Canva site directly** — this environment's network policy blocks both domains. What's said below about Gauravi's "approach" leans on the well-known pattern in that corner of design-portfolio culture (a documented design system, a colophon/site-info page, a visible build changelog), not her literal copy. Worth a five-minute read of the real page before locking §8 in.
- **Repo:** the plan was to spin up a fresh `swati-11/portfolio` repo, but this session's GitHub integration is scoped to `swati-11/social_listner` only and can't create new repos (403, insufficient integration scope). Building at `/portfolio` in this repo, on branch `claude/portfolio-design-system-xzi1jx`, for now. Once you create an empty `swati-11/portfolio` repo and grant this integration access, migrating is a clean copy.
- **You write the words.** Everything in §5–6 is a framework and a question bank, not drafted copy. I'll structure, edit, and push back on vague claims — the research judgment and the story are yours.

## 1. Principles

- System before pages — tokens and components built once; every new case study after that is assembly, not new design.
- Documented, not just designed — a site-info page explaining typography, stack, and decisions. Process transparency is itself evidence of how you think.
- One case-study skeleton, always — same eight sections, same order, every project.
- Content is data, not layout — case studies live as structured content files; adding project #5 never touches design code.
- Ship thin, then widen — design system + one fully-written case study + about + contact first.

## 2. Visual direction — reconciling your two references

Your zip contains two aesthetics:

- **Reference A** (`1.jpg`, `7.jpg`, `9.jpg`) — your actual customized content: cream/red hero ("Design Researcher & Frugal Innovator"), a red "Work" section with the real Android Auto case-study framing ("Can AI be trustworthy without showing its work?"), About, "Work with me" footer. Editorial serif headline, nostalgic objects (vintage iMac, notebook, taxi).
- **Reference B** (`home.jpg`, `3.jpg`, `5.jpg`, `8.jpg`) — rust/brown template scaffolding: "this week's highlights," Culture/Moments/Media folders, polaroid collage, mostly stock imagery and placeholder labels ("Culture.jpg"). Reads as an unfinished starter template rather than customized content.

**Recommendation:** build the system on Reference A — it carries your real thesis, real case study, real voice. Keep the editorial serif, the confident red accent, the nostalgic-object motif. Borrow just the polaroid/evidence-tile texture from Reference B for research artifacts inside case studies (sketches, interview stills), used sparingly. Flag it if you actually want the journal-style direction instead — the design system in §4 would shift.

## 3. Site map

- `/` — hero + thesis, 3 featured case studies, about teaser, contact CTA
- `/work` — index of all case studies, filterable by type (voice/multimodal, research method, systems)
  - `/work/[slug]` — case study (the repeatable template, §5)
- `/about` — longer bio, how you work, principles
- `/site-info` — colophon: typography, stack, decisions, build changelog (§8)
- `/contact` — or folded into the footer: email, calendar link, LinkedIn. No form.

## 4. Design system

**Color** (from Reference A): `--paper #F6EEE0` · `--ink #241B16` · `--brick #B72E22` (accent) · `--rust #8B4636` (secondary) · `--sand #E7D9C0` (surface) · `--muted #7A6A57`

**Type:** Display — Fraunces (H1/H2, matches your existing headline weight). Body/UI — Inter. Scale 14/16/20/28/40/64, line-height 1.15–1.35.

**Layout:** 12-column grid, ~1120px max content width, 96–140px vertical rhythm between sections, asymmetric hero matching your existing composition.

**Components built once, reused everywhere:** Nav (pill style), CaseStudyCard, EvidenceTile (the polaroid motif, used sparingly), DecisionLog, PullQuote, ImpactStat, ContactFooter.

**Motion:** restrained — fade/slide-up on section entry, hover-lift on cards. Nothing scroll-jacked.

## 5. The repeatable case study framework

Every case study runs the same eight sections, same order:

1. **Snapshot** — role, timeline, team, tools, one-line thesis (metadata, not prose)
2. **The question** — your provocative framing question + why it mattered to the business
3. **Context & constraints** — scale, stakeholders, technical/safety limits
4. **Process & evidence** — methods used, real artifacts, what you did with your own hands
5. **Decisions** — a running log: constraint → options considered → what you chose → why (the credibility section)
6. **Outcome** — what shipped, metrics if available, what changed for users/business
7. **Reflection** — what you'd do differently, what you learned
8. **Next** — link to the next case study + contact CTA

Question bank for §5 (example — Decisions): *What are three real trade-offs you navigated? For each: what did stakeholders want, what did the research show, what did you choose, what did it cost you?*

## 6. Writing process (for you to run per case study)

1. Brain-dump — answer the §5 question bank off-site, no polishing yet
2. Cut to the "so what" — every paragraph should justify why a reader cares
3. Voice pass — first person, active voice, confident without selling, short paragraphs
4. Evidence check — every claim gets one artifact next to it

Target: 600–900 words of running text per case study, plus visuals. I'll edit for structure and clarity once you've drafted; the story stays yours.

## 7. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Static-friendly, fast, easy Vercel deploy |
| Styling | Tailwind mapped to the §4 tokens | Tokens stay the single source of truth |
| Content | MDX + typed frontmatter | New case study = a content file, not a code change |
| Validation | Zod schema on frontmatter | A malformed case study fails the build, not the site |
| Hosting | Vercel, free tier | Custom domain later, zero-config previews |

## 8. Site-info page (the transparency move)

A dedicated `/site-info` documenting typefaces and why, the color system and why, the stack, what's handmade vs. templated, accessibility choices, and a short changelog of the site itself (e.g. "v0.1 — shipped design system + case study #1, Sep 2026"). Doubles as meta-evidence of design-systems thinking, next to the work that proves the same thing.

## 9. Phased roadmap

- **Phase 0** — this plan (done, pending your sign-off on §2 and §10)
- **Phase 1** — design system: tokens, type, component library, deployed skeleton
- **Phase 2** — case study template component, wired to real frontmatter fields
- **Phase 3** — you write case study #1 (Android Auto) using §5–6; I assemble it into the template
- **Phase 4** — About, Contact, Site-info pages
- **Phase 5** — case studies #2–3 (repeat: you write, I assemble)
- **Phase 6** — polish: accessibility, performance, responsive QA, meta/OG tags
- **Phase 7** — launch: custom domain, privacy-respecting analytics, link from resume/LinkedIn

## 10. What I need from you next

- [ ] Confirm — or override — the visual-direction call in §2
- [ ] Your case study list: title + one-line thesis for each (Android Auto is clearly #1)
- [ ] Any real outcome metrics you can share for case study #1
- [ ] Contact: email + links only, or a form?
- [ ] Say "go" on Phase 1 — I'll scaffold Next.js + the design system at `/portfolio` in social_listner (or in a fresh repo, once you create one and grant access)
