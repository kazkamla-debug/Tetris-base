# Devin-powered Partner Operating System for Japan

A polished React + TypeScript + Vite single-page application that models a **repeatable partner
revenue engine** for Devin (Cognition) in the Japanese enterprise IT market. It brings partner
management, enablement, and forecast discipline into one operating view.

> This app lives in the `partner-os/` subdirectory of the repository. The rest of the repo is an
> unrelated Unity Tetris game and is intentionally left untouched.

---

## 1. What was built

A modern enterprise-SaaS style operating system with **9 sections plus a Concept Guide**, all driven
by typed sample data and rule-based, client-side generators:

1. **Dashboard** (`/`) — StatCards derived from the data (partners, accounts, opportunities,
   partner-sourced / partner-influenced pipeline in ¥, high-risk opportunities, next actions due this
   week, average forecast confidence) plus the three colour-coded operating motions.
2. **Partner Profiles** (`/partners`) — partner list + detail view (role, strengths, champions,
   onboarding status pill, Devin fit tags, current focus, next action, risks).
3. **Target Account Plans** (`/accounts`) — table + expandable detail with colour-coded
   Brownfield/Greenfield and forecast-confidence pills.
4. **Use Case Hypothesis Generator** (`/use-case`) — form → structured Devin use-case hypothesis.
5. **Partner Sales Play Generator** (`/sales-play`) — partner-specific sales play (entry point,
   persona, first-meeting narrative, discovery questions, demo flow, PoV proposal, ROI, objection
   handling, next step).
6. **Meeting Summary / Next Action Tracker** (`/meeting`) — prefilled SHIFT meeting note → structured
   summary, roles, next action, risk, forecast confidence and sourced/influenced classification.
7. **Forecast Confidence Scoring** (`/forecast`) — 9-item scorecard → High / Medium / Low.
8. **Weekly Partner Pipeline Review** (`/weekly-review`) — new / updated / stalled, pipeline by
   sourcing and confidence, key risks, required support, forecast changes, next-week priorities.
9. **90-Day Action Plan** (`/plan-90`) — three colour-progressing columns (0–30 / 30–60 / 60–90).

- **Concept Guide** (`/concepts`) — plain-language definitions of **Interlock**, **Brownfield** and
  **Greenfield**, also surfaced as tooltips where the terms appear.

## 2. How to run locally

```bash
cd partner-os
npm install
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173`).

Other scripts:

```bash
npm run build     # type-check + production build
npm run preview   # preview the production build
npm run lint      # oxlint
```

> **Node version:** this project uses Vite 7, which requires **Node.js 20.19+ or 22.12+**. Node 22.x
> is recommended (the toolchain's native bindings install cleanly there).

## 3. Key files created

```
partner-os/
├─ src/
│  ├─ App.tsx                     # Router + all routes
│  ├─ index.css                   # Global design tokens + all component styles
│  ├─ components/
│  │  ├─ Layout.tsx               # Sidebar + content shell
│  │  └─ ui.tsx                   # Card, StatCard, Pill/StatusPill, Table, Section, Tooltip, PageHeader
│  ├─ data/                       # Typed sample data + interfaces
│  │  ├─ partners.ts
│  │  ├─ accounts.ts
│  │  ├─ opportunities.ts
│  │  ├─ pipeline.ts              # Derived metrics, weekly review, 90-day plan, sample meeting note
│  │  └─ concepts.ts
│  ├─ lib/                        # Rule-based generators (pure functions)
│  │  ├─ useCaseGenerator.ts
│  │  ├─ salesPlayGenerator.ts
│  │  ├─ meetingStructurer.ts
│  │  └─ forecastScoring.ts
│  └─ pages/                      # One component per section (9 + Concept Guide)
└─ README.md
```

## 4. Architecture summary

- **Vite + React + TypeScript** single-page app; **react-router-dom** for navigation.
- **Plain CSS with design tokens** (CSS custom properties in `index.css`) — no Tailwind, no UI
  library. Colours encode meaning: deep blue = strategy/revenue engine, teal = enablement/onboarding,
  orange = forecast/risk/next action.
- **Data layer** (`src/data/`) holds all sample content behind TypeScript interfaces. Dashboard and
  weekly-review metrics are **derived** from this data, not hard-coded.
- **Logic layer** (`src/lib/`) holds pure, rule-based generator functions. Each page is a thin view
  that renders data + generator output. No network calls, no backend.

## 5. Important product decisions

- **Rule-based & fully client-side.** The "generators" are deterministic keyword/heuristic functions,
  not LLM calls — predictable, offline, and easy to reason about in a demo.
- **Plain CSS design system.** Keeps dependencies minimal and the styling transparent.
- **Not a CRM replacement.** This is an *operating layer* on top of the partner motion: it structures
  hypotheses, plays, meetings and forecast discipline. It complements a CRM (source of record) rather
  than replacing it.

## 6. Trade-offs / limitations

- **Mock data only** — no live integrations; numbers are illustrative.
- **No persistence** — edits (scorecards, notes, generator inputs) live in React state and reset on
  reload.
- **No backend / auth** — everything runs in the browser.
- **Generators are heuristic** — they encode good-practice patterns, not real ML inference.

## 7. Suggested next improvements

- Persist edits (localStorage or a lightweight backend) and make opportunities editable.
- Wire a real CRM/source-of-record integration for accounts and pipeline.
- Replace heuristic generators with an LLM-backed service (keeping the same interfaces).
- Add charts (pipeline trend, confidence distribution) and CSV export for the weekly review.
- Add tests for the generator functions and basic component smoke tests.

## 8. Three-minute demo script (Gardner Johnson interview)

> Delivered while clicking through the app.

**(0:00) Why Japan needs a repeatable partner revenue engine.**
"Japan's enterprise IT market is huge, relationship-driven, and dominated by SIers and legacy
estates. You can't win it with one-off deals — you win it by building a *repeatable* engine with the
right partners. This is that engine, as an operating system." *(Show the Dashboard: five strategic
partners, target accounts, partner-sourced vs. influenced pipeline in yen.)*

**(0:30) How Devin structures partner onboarding + enablement.**
"Each partner has a clear role and Devin fit — SHIFT for quality and Devin Review, ULS for engineering
transformation, CTC for enterprise implementation, NTT DATA and Fujitsu for large-scale SI and
modernization. We track onboarding status so enablement is deliberate, not accidental." *(Open Partner
Profiles.)*

**(1:00) How enablement creates pipeline.**
"Enablement only matters if it creates pipeline. So we turn it into tools partners actually use: a Use
Case Hypothesis Generator that maps a partner + account context to concrete Devin use cases —
Brownfield like legacy test generation and COBOL-to-Java prep, or Greenfield like MVPs — and a Sales
Play Generator that produces a partner-specific play for the Japanese market." *(Generate a use case
for SHIFT + the financial institution, then a sales play.)*

**(1:45) How sales interlock + forecast discipline are managed.**
"Then we run it with discipline. We structure partner meetings into opportunities, owners and next
actions; we score every opportunity against nine qualification criteria to get an honest High /
Medium / Low; and we hold a weekly partner pipeline review — new, updated, stalled, risks, required
support, next-week priorities. That's interlock: partner, account and technical teams pointed at the
same accounts, use cases, next actions and forecast." *(Show Meeting tracker → Forecast scoring →
Weekly review.)*

**(2:30) Why it complements rather than replaces CRM.**
"This doesn't replace the CRM — the CRM stays the system of record. This is the operating layer that
makes the partner motion repeatable and forecastable on top of it."

**(2:45) How it reflects my approach to the Partner Director role in Japan.**
"My approach is simple: pick the right partners, enable them to sell a specific outcome, and run a
disciplined operating rhythm. The 90-Day Plan shows exactly how I'd start — align in the first 30,
enable and create pipeline by 60, and lock in interlock and forecast discipline by 90." *(End on the
90-Day Action Plan.)*

---

## Self-review & improvements

After the initial build I ran `npm run build` and `npm run lint` (both clean) and clicked through all
nine pages plus the Concept Guide in the dev server on a laptop-width screen. Findings and fixes:

- **Toolchain stability:** the default scaffold pulled bleeding-edge Vite 8 (Rolldown), whose native
  binding failed to install in this environment. Pinned to stable **Vite 7 + `@vitejs/plugin-react` 5**
  and documented the **Node 20.19+/22.12+** requirement so the app builds reliably.

### Browser click-through (all 10 routes, laptop width)

I ran the dev server and clicked through every route while recording. Verified end-to-end:

- **Navigation** — all 10 sidebar links (`/`, `/partners`, `/accounts`, `/use-case`, `/sales-play`,
  `/meeting`, `/forecast`, `/weekly-review`, `/plan-90`, `/concepts`) render without blank states or
  console errors; the active link highlights correctly and the catch-all route falls back to the Dashboard.
- **Dashboard metrics are derived, not hard-coded** — 5 partners, 5 accounts, 5 opportunities,
  ¥1.3億 partner-sourced, ¥2.2億 partner-influenced, 1 high-risk, 2 next actions due this week,
  avg. confidence Medium (2.2/3). These match the sample data.
- **Generators are input-dependent** (the key correctness check): the Use Case generator switches its
  recommended use cases from the Brownfield set (Legacy understanding, Test generation, Java upgrade)
  to the Greenfield set (MVP, Internal tool, Prototype) when the opportunity type changes; the Sales
  Play generator swaps its emphasis from SHIFT (quality / testing / Devin Review) to Fujitsu
  (large-scale SI transformation / Devin-powered service offerings) when the partner changes.
- **Forecast scoring recomputes live** — selecting the Public Sector opportunity prefills 3/9 → **Low**,
  and ticking criteria transitions the pill 5/9 → **Medium** → 8/9 → **High**, matching the ≥7 / 4–6
  thresholds. The panel also lists exactly which criteria remain to close.
- **Meeting structurer** — the prefilled SHIFT note is correctly classified Partner-sourced / High
  confidence with the "Test generation + Devin Review" use case, owner and due date extracted.
- **Concept Guide + tooltips** — Interlock, Brownfield and Greenfield definitions render on `/concepts`
  and also surface as hover tooltips on the Dashboard "interlock" term and the Brownfield/Greenfield
  pills.

**Issues found:** none blocking. Contrast, color-coded pills, responsiveness and the 90-Day Plan's
blue→teal→orange progression all read correctly at laptop width, so no additional fixes were required
beyond the toolchain pinning above.
