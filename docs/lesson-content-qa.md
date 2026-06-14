# Lesson Content QA — Report (ROADMAP §14)

> Pre-launch content-quality review of all 30 lessons. **Report only — no content edited.**
> Date: 2026-06-14.
>
> **Method:** structured review of all 30 lessons (title, skill, description, step
> titles/count, duration) via a parsed digest; full read of a representative
> lesson (Day 1) end-to-end; and cross-cutting pattern checks across all 30
> (acronym glossing, placeholders/TODOs, duplicate titles, skill-vs-title
> overlap, step-count consistency). Line-by-line copy editing is deliberately
> left to the approved fix batch, not this pass.

## Headline

**The lesson content is in good, launch-ready shape.** It is unusually
*consistent* and clean:

- Every lesson is 15 min with a clear skeleton — intro blocks (Start Here / The
  Problem / The Insight) → steps (Why This Matters → When to Use → numbered
  practice → Check → Small Win) → identity shift → reflection → flashcards →
  quiz → habits.
- Copy is short-sentence, plain-English, beginner/ESL-friendly **by design** —
  this is a deliberate register, not weak writing.
- Acronyms/frameworks are defined where introduced (CPR on Day 16, STOP on
  Day 5, Proof/Risk/Next-Step on Day 18) and reinforced in the quizzes.
- **No placeholders, TODOs, lorem, or empty content** anywhere.
- Steps are almost perfectly consistent: 4 steps each, except the three
  module-review lessons / two Expression lessons which have 5 (Days 10, 11, 12).

So this QA is about **light polish, not repair.** Findings below.

---

## Launch polish — easy, high-confidence fixes

**L1. `skillName` echoes the lesson title.** On the lesson card and completion
modal the skill chip often repeats the title almost verbatim:
- Day 2 — title *Warm Face & Eye Contact* = skill *Warm Face & Eye Contact* (exact duplicate).
- Days 1/3/4/5/6 — skill is a near-subset of the title (*Build Calm Presence* / *Calm Presence*, *Calm Posture* / *Calm Posture*, …).
The user sees the same phrase twice. Fix: make `skillName` name the underlying capability distinct from the title (copy-only; ripples just to the "You trained: X" string). *(Clearest cases are launch polish; a full 30-skill pass is post-launch — see P3.)*

**L2. Repetitive final-step titles.** "Use It in Real Life" appears verbatim as
the closing step in 3 lessons, and many others use near-identical apply-step
titles. The *apply step itself* is good and should stay; only the repeated
wording is worth varying (e.g. "Use It in a Real Conversation", "Try It Today",
"Use It This Week"). Title text only.

**L3. Two soft/vague lesson titles** stand out against otherwise crisp,
verb-led titles:
- Day 7 — *Use Space Well* (skill: Calm Positioning) — vague about what it teaches (proxemics/positioning).
- Day 15 — *Be Real, Stay Balanced* (skill: Honest Connection) — abstract vs the rest.
Both are easy, isolated retitles.

---

## Post-launch improvement — useful, not urgent

**P1. "Calm" is overused as the signature adjective.** Six of the first seven
Presence skills lean on it (Calm Presence / Posture / Stillness / Positioning /
Voice / Under Pressure), and it recurs later (Calm Conviction, Calm Boundaries).
On-theme (Presence = calm), but more vocabulary variety would make skills feel
distinct. This is a broad naming/copy pass → post-launch.

**P2. Module-completion lessons read as system labels.** Day 10/20/30 titles —
*Complete Module 1: Presence*, *Complete Module 2: Expression*, *Complete
Module 3: Connection* — are functional but flatter/less inviting than the rest.
Warmer titles would fit better, and this naturally pairs with the §13 Day-30
work and §7.1 module-boundary framing → post-launch.

**P3. Full `skillName` ↔ title de-duplication pass** across all 30 (beyond the
obvious cases in L1) — a coherent rename so each skill complements rather than
echoes its title.

---

## Do not touch now — would become a rewrite

- **Exercise mechanics and pedagogy.** The 30-lesson arc, step exercises,
  `structuredContent` depth, flashcards, and quizzes are coherent and considered;
  reworking them is a content rewrite, explicitly out of scope.
- **The simple/short-sentence register.** Do not "upgrade" it into richer prose —
  it's a deliberate accessibility choice. "Awkward" short phrasing here is
  intentional, not an error.
- **Step-count normalization** (Days 11/12 have 5 steps vs neighbours' 4).
  Harmless; "fixing" it means cutting or merging real content. Leave.
- **The formulaic Check / Small Win callouts and the consistent skeleton.**
  This is intentional reinforcement and a strength, not duplication to remove.

---

## Recommended smallest first batch (for your approval)

A tight, **copy-only, zero-ripple** batch — no structure, mechanics, skill
names, or screen changes:

1. **L3** — retitle the two soft titles (Day 7, Day 15). *(2 edits)*
2. **L2** — vary the 3 verbatim "Use It in Real Life" step titles. *(3 edits)*

That's ~5 small string edits, each isolated and high-confidence. It removes the
most visible rough edges with essentially no risk.

If you want slightly more in the first batch, add **L1 (clearest cases only)** —
fixing the Day 2 exact duplicate and the most obvious Module-1 echoes (a handful
more string edits, still copy-only). I'd hold the **full** skill-rename pass
(P3) and the "Calm" variety pass (P1) for post-launch.

**Nothing implemented.** On your approval of a batch, I'll make exactly those
edits and run `npx tsc --noEmit` to confirm the lesson data still type-checks.
