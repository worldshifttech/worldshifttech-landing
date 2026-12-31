# CLAUDE.md — World Shift Technologies
> This file is the single source of truth for every Claude Code session working on this project.
> Read it fully before writing any code. Every decision should be grounded in this context.

---

## Start Here

- This repo is the public site at worldshifttech.com plus the admin dashboard and client portals. It was also the control plane for the WST orchestrator, which Drew is **retiring** in favor of using Claude Code directly (cloud sessions). It was retired in Session 90: the crons, `/api/orchestrator/*`, `/admin/repos`, `/admin/reviews`, `/admin/spend` and the Run Planning Session buttons are gone. The `repos`, `agent_sessions`, `review_items` and `orchestrator_settings` tables remain in the database, unused. `ORCHESTRATOR_DESIGN.md` is now a short retirement note; the old design is in git history.
- Current state and history: `NOTES.md` (reverse-chronological, one entry per session; the top entry is the latest). Orchestrator design and known risks: `ORCHESTRATOR_DESIGN.md`. Next.js rules for this version: `AGENTS.md`.
- Plans from planning sessions go in `docs/plans/` (create it if missing), committed and pushed, so the next chat can find them. A new chat starts with no memory of the last one.
- Cross-project knowledge (the WST App Standard, the pricing guide, `docs/patterns/catalog.md`) and the app builder (`bootstrap.js`) live in the sibling repo `wst-build-manager`. In the WST cloud environment it is already at `../wst-build-manager`. If it is missing (the session was started in another environment), clone it: `git clone https://github.com/worldshifttech/wst-build-manager.git ../wst-build-manager`. If that fails, tell Drew to start the chat in the **WST** environment. Building a new app, or anything that needs `bootstrap.js`, belongs in a WST-environment chat, not in this repo.
- **Positioning since Session 92 (December 30, 2026):** Drew teaches people to work with AI, one-on-one. The settled pitch is in `lib/site.ts` and is not reworded. The headline, positioning and services sections below, and `WST_BRAND_GUIDE_2026.md`, are older; where they differ, follow the live homepage.
- The product concept described below (personalized front door, content pipeline) is the original vision. Where it conflicts with `NOTES.md` or the code, trust those.
- **Advisor (WST).** With `wst-build-manager` attached as a second repo (it sits at `../wst-build-manager`), read `../wst-build-manager/docs/advisor/lessons.md` and `principles.md` first, check `open-cards.md` for cards about this app, and follow `wording-guide.md` (no em-dashes, no "not just X but Y"). To ask a role (UX/UI, CTO, CIO, QA and so on) for its view, read its file in `../wst-build-manager/docs/advisor/roles/` and answer as that role. Big or hard-to-reverse choices follow `authority.md`: say what will happen if Drew approves. If the hub is not attached, say so and ask Drew to attach it, or to paste the block from `docs/advisor/paste-block.md`. Do not write to the hub from an app chat unless Drew routes the work there.

## Working Rules

- **"Deploy" means push.** When Drew says "deploy", commit and push to `origin/main` right away with no confirmation. Still show what was pushed. There is no staging: `main` is production and Vercel auto-deploys from it. In a cloud session that cannot push to `main` directly, push the branch and say so.
- **Case study copy describes outcomes, not method.** Anything public (the `story` field in `content/case-studies/*.md`, `/case-studies/[slug]` pages) says what the tool accomplished, never exactly how it was built: no field counts, filter order, branch logic or named engineering techniques. Good altitude: task, mechanism in one clause, outcome. The `pain_points` and `results` arrays can stay detailed. Reason: these files render verbatim to visitors, and Drew does not want readers replicating the build instead of hiring him.
- **New public pages use `app/components/site/SiteShell`** (Session 92) and take their facts from `lib/site.ts`. Add each one to `lib/library.ts` so the Library, sitemap and llms.txt list it. The older landing pages (`/clickup`, `/your-team-and-ai`, `/operational-tools`, and so on) keep their own inline nav and footer.
- **No public pricing** (see "What NOT to Do"). The only disclosed price is the audit's flat fee.
- **Learning loop.** If a session produces something reusable across Drew's apps, or ports a pattern from another app, add or update its entry in `wst-build-manager/docs/patterns/catalog.md` (in the WST cloud environment that repo is at `../wst-build-manager`; otherwise tell Drew). Before designing something with AI calls, auth, cost tracking or tests, read that catalog and reuse what fits.

---

## How to end every reply (Drew's standing rule, 2026-11-15)

Drew presents each app to clients and to UX/UI people, so every reply that finishes a piece of work ends with the same three parts, in this order, in plain language (no file names or jargon in parts 1 and 2):

1. **What was done, as the user will experience it.** What a visitor, client or admin will see, tap and feel now: the screens, the steps, the wording, what happens on a phone, what happens when something goes wrong. Write it the way a designer would present it to the client.
2. **What to review.** The specific thing Drew should look at or try (a link, a screen, a flow), or "nothing to review yet, here is the summary". Never leave it empty.
3. **What Drew needs to do.** A short, numbered list headed **Drew, you need to:** with every question to answer and everything to provide or click. If there is nothing, say "Nothing needed from you."

Technical detail stays out unless it needs a decision from Drew. If a technical choice is minor or you are confident, pick the default, say in one line what you chose, and move on. Only raise a technical question when it is a major decision (money, security, data, hard to reverse), and then give a recommendation and make it one of the numbered items in part 3. Keep the plain-words summary honest: say what was not tested or is not live yet.

This applies in every routed session in any app repo, whatever that repo's own CLAUDE.md says (a repo's CLAUDE.md that lacks this section does not switch it off). When you bootstrap or touch an app's `CLAUDE.md`, copy this section in. This is the same section as in `wst-build-manager/CLAUDE.md` and `starter-template/CLAUDE.md`; keep them in step.

---

## Who This Is For

**Drew Griffiths** — founder of World Shift Technologies (worldshifttech.com), also branded as Fractional Business Companion. Drew builds AI Super Agents and workflow automation systems for growing businesses. His core value proposition: **"I build digital copies of you."**

Drew works with solo consultants, agencies, and growing teams who are drowning in operational work. He doesn't sell software — he builds AI employees that actually do the work.

**Contact:**
- Email: drew@worldshifttech.com
- Calendly: calendly.com/fractionalbusinesscompanion/wst

---

## What We're Building

A Next.js marketing app at worldshifttech.com with two systems:

### System 1 — Personalized Front Door (the app)
A visitor lands on a clean, personal home screen introducing Drew and the mission. They then answer 2 questions:
1. "How did you find this site?" (options: I know Drew personally / Found it through search / Referred by someone / Saw Drew's work somewhere)
2. "Briefly describe what you do." (short text field)

Based on their answers, the app calls the Claude API with Drew's case study library as context and generates a **personalized landing page** — their specific pain, Drew's relevant proof, and 2-3 use case scenarios tailored to them.

A session cookie stores their answers and generated page so returning visitors see their personalized version immediately without re-answering.

### System 2 — Content Pipeline (back-end brain)
Drew uploads a case study doc to a designated Google Drive folder. A Zapier webhook hits a Vercel API route, which reads the doc, asks Claude to extract and format it into the case study schema, and commits it to the `/content/case-studies/` folder in this repo. Vercel auto-redeploys. The personalization engine always has fresh proof.

---

## Brand

**Colors** (per `WST_BRAND_STYLE_SHEET.pdf`, light-theme rebrand 2026):
- Tech Blue: `#00205C` (primary text/headings, nav/footer brand band)
- World Teal: `#4B858E` (accent, CTAs, highlights — unchanged)
- Soft Teal: `#91B6BB` (secondary accent — badges, subtle hover fills)
- Soft Gray: `#76777A` (secondary/muted text — corrected from prior `#767B7A`)
- Off-white: `#F4F2EE` (default page background)
- White: `#FFFFFF` (elevated card/surface background)
- Near-black: `#080C14` (kept narrowly as text-on-teal in buttons, e.g. `bg-teal text-near-black`; no longer used as a page background)

**Logo files:** `_old-site/World_shift_tech_LOGO_PRIMARY.png` (navy logo — use everywhere now; the white logo variant is retired since the site is no longer dark)
**Headshot:** `_old-site/Drew_Headshot.jpg`

**Typography direction:** Premium, professional, founder-led. Not generic AI agency. Light backgrounds with navy text and teal accents — the app now hosts client portals showing project roadmaps, so readability comes first. Personal and human, not corporate.

**Tone:** Direct. Warm. Outcome-focused. No corporate jargon. No em-dashes. Speaks to operators, not executives.

---

## Positioning & Messaging

**Primary headline (use this):**
> "Your Next Hire Shouldn't Be a Person. It Should Be an AI Super Agent."

**Subheadline:**
> "Custom AI automations built, managed, and optimized inside your ClickUp workspace. For solo professionals, agencies, and growing teams who are done wasting time on repetitive operations."

**Core positioning:**
- World Shift Technologies is in an uncontested market position — nobody offers ClickUp Brain agents as a managed service
- ZenPilot charges $4K–$75K with zero AI capability. Fractional COOs cost $10K–$20K/month with no tech implementation. Drew delivers both at $500–$5K/month
- Lead with outcomes, not technology. "We build digital employees that save you 2 days per week" — not "we build Zapier workflows"
- The fractional COO comparison is the strongest anchor: same operational leverage at 10–30% of the cost, with 24/7 execution

**Audience pain points to reference:**
- Solo founders: "I'm the bottleneck," revenue ceiling because all hours go to maintenance, 2+ hours/day on admin
- Agencies: 70% report burnout, doing more work for less money per project, fear of competitive irrelevance
- Both: tried Zapier (broke), tried VAs (quit or guessed wrong), tried ChatGPT (can't trust it enough)

**Key stats to use:**
- $12B AI agent market in 2024, projected $48B by 2030
- 60% of job roles have 1/3 of activities automatable (McKinsey)
- 55% reduction in first response time with AI agents
- 3.5–8x ROI documented in implementations
- $1,700 investment → $16,800 measurable annual value (Rafael case study)
- ROI typically pays back in 30–60 days

---

## Services Drew Offers

1. **AI Super Agents** — ClickUp Brain agents that handle operational tasks (onboarding, QA, reporting, customer service, meeting notes)
2. **Workflow Automation** — Zapier, Make.com, n8n builds
3. **ClickUp Implementation** — Full workspace architecture and systems
4. **Fractional COO Advisory** — Strategic operations leadership
5. **AI Agent Development** — Custom agent builds beyond ClickUp

**Pricing:** Not published on the site. Every engagement is scoped and priced per client
internally (see admin/project tooling in `/app/admin` and `/app/projects`), not shown as
public tiers. The `$500–$5K/month` range below is internal positioning context only, for
comparing against ZenPilot/fractional COO costs — don't surface it as a pricing table or
tier list on any public page. The one exception is the AI audit itself (`/app/audit`),
which has its own disclosed flat fee ($500–$1,500) since that's a distinct, bounded offer.

---

## Case Study Library

Case studies live in `/content/case-studies/` as markdown files. Each follows this schema:

```
---
client_type: [agency | saas | nonprofit | consultant | family_business]
industry: [digital_marketing | technology | nonprofit | creative_studio | distribution]
pain_points: [array of strings]
solution_type: [super_agent | clickup_implementation | automation | fractional_coo]
tools_used: [array: clickup, zapier, make, n8n, claude, etc.]
results:
  time_saved: [X hours/week]
  roi: [$ annual value or X% improvement]
  payback_period: [timeframe]
headline: [one sentence outcome]
story: [markdown narrative, 200-400 words]
---
```

**Current case studies (anonymized):**
- Digital marketing agency: ClickUp rebuild + AI agent system (Boost Local type)
- SaaS company: Customer success automation, 10–15 hours/week saved
- Technology firm: Knowledge management agent, $50K–$100K/year institutional knowledge preserved
- Nonprofit: Donor automation, Zapier + Mailchimp integration
- Creative studio: Intake and triage system, Jotform + ClickUp optimization
- Consultant: Meeting prep automation, $1,700 investment → $16,800 annual value

---

## App Architecture

```
/app
  /page.tsx              — Home screen (personal intro, Drew photo, mission)
  /meet/page.tsx         — Question flow (2 questions)
  /for-you/page.tsx      — Personalized result page (generated by Claude API)
  /api
    /personalize/route.ts  — Claude API call with visitor answers + case studies
    /ingest-case-study/route.ts  — Webhook endpoint for Zapier content pipeline
/content
  /case-studies/         — Markdown files, one per case study
/lib
  /case-studies.ts       — Helper to read and parse case study files
  /claude.ts             — Claude API wrapper
  /session.ts            — Cookie session management
/public
  /Drew_Headshot.jpg
  /World_shift_tech_LOGO_PRIMARY.png
```

---

## Session / Cookie Logic

- On first visit: generate UUID, store in cookie `wst_session`
- After question flow: store answers in cookie `wst_visitor` as JSON
- After page generation: cache generated content in cookie or simple KV store
- On return visit: detect cookie, skip questions, render personalized page directly
- Cookie expiry: 30 days

---

## Claude API Usage

Model: `claude-sonnet-5-5` (the 4-20250514 snapshot is retired and returns 404). Claude 5.x thinks by default and thinking tokens use `max_tokens`, so every call sets thinking explicitly: Sonnet 5.5 takes `{ type: "between_tools" }` (it rejects `disabled` with a 400).

**Personalization prompt structure:**
```
System: You are the content engine for World Shift Technologies. 
Given a visitor's background and how they found the site, 
generate a personalized landing page that speaks directly to their situation.
Use the provided case studies as proof. Be direct, warm, outcome-focused.
No em-dashes. No corporate jargon.

Context provided:
- Visitor source: [how_they_found_site]
- Visitor description: [what_they_do]
- Available case studies: [relevant_case_studies_as_JSON]

Generate:
1. A headline that speaks to their specific situation
2. 2-3 sentences describing their pain as Drew understands it
3. The most relevant case study match with results
4. 2-3 specific use case scenarios for their business type
5. A CTA that fits their context
```

---

## Design Rules

- Light backgrounds (off-white `#F4F2EE` default, white `#FFFFFF` for elevated cards/surfaces)
- Navy (`#00205C`) for primary text and headings; teal (`#4B858E`) and soft teal (`#91B6BB`) for accents, CTAs, highlights
- Soft gray (`#76777A`) for secondary/muted text
- Premium, professional, highly readable typography — single Poppins family (Google Fonts) in two weight roles: Poppins 300 for headlines/section titles, Poppins 400/500 for body — upright only, no italics
- Drew's headshot is prominent on the home screen — this site is personal and founder-led
- No generic AI aesthetics (no purple gradients, no Inter font, no cookie-cutter layouts)
- Mobile responsive — Drew sends people here from his phone
- Fast — personalized page should feel instant (stream the response if needed)

---

## What NOT to Do

- Don't use em-dashes anywhere in copy
- Don't lead with technology — lead with outcomes
- Don't make this feel like a SaaS product page — it's a founder's personal practice
- Don't hide Drew's face — the headshot is a conversion signal
- Don't publish pricing tiers or numbers on public pages — pricing is scoped per client internally, not shown on the site (exception: the audit's flat fee, which is a disclosed standalone offer)
- Don't make the question flow feel like a form — it should feel like a conversation
- Don't generate a wall of text for the personalized page — it should feel curated and specific

---

## Current Status

The original build checklist is out of date. The front door (`/meet`, `/for-you`, `/api/personalize`) and the case study pages exist, and the site has grown well past them into the admin dashboard, client portals, orchestrator and demos. The Zapier content pipeline (`/api/ingest-case-study`) was never built: there is no such route. The live status is the top entry of `NOTES.md`. Do not treat the original first-session goal as a task.
