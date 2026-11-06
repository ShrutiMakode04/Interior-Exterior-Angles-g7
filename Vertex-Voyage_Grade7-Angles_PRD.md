# Product Requirements Document (PRD)
# Vertex Voyage — Interior & Exterior Angles of Triangles and Polygons
### Grade 7 Math · Intellia SG · Global Curriculum Edition

| Field | Detail |
|---|---|
| **Document Version** | 1.0 — September 2026 |
| **Lesson Title** | *Vertex Voyage: The Great Angle Expedition* |
| **Topic** | Interior and Exterior Angles of Triangles and Polygons |
| **Grade / Age Band** | Grade 7 (international equivalents: Year 8 UK, Secondary 1 Singapore, MYP Year 2, Class 7 CBSE) · Ages 12–13 |
| **Curriculum Scope** | Global — CBSE (India), Common Core (USA), Cambridge Lower Secondary / IGCSE, Singapore MOE, IB MYP, UK National Curriculum (KS3) |
| **Reference UI (mirror exactly)** | https://equal-tau.vercel.app/ |
| **Reference Repo (structure to resonate with)** | https://github.com/dsamyak/equal |
| **Parent Course Page** | https://intelliasg.com/courses/grade-7-math/ |
| **Proposed Lesson URL** | https://intelliasg.com/courses/grade-7-math/lessons/interior-exterior-angles/ |
| **Brand** | Intellia SG — *"Think. Explore. Become."* |
| **Companion Document** | `Vertex-Voyage_Grade7-Angles_TRD.md` |

---

## Table of Contents
1. Executive Summary
2. Product Vision & Goals
3. Target Users
4. Global Curriculum Alignment
5. Product Narrative — World, Characters & Mascot
6. The 6-Phase Learner Journey (Overview)
7. Phase-by-Phase Design — Intro, Wonder, Story
8. Simulation Design (Detailed) — 4 Unique Stations
9. Practice Engine & Question Bank Design
10. Gamification Design
11. Audio & Narration Requirements
12. UX & Visual Design Requirements
13. Content & Localization Requirements
14. Success Criteria (v1.0)
15. Out of Scope (v1.0)
16. Assumptions, Open Questions & Risks
17. Appendix

---

## 1. Executive Summary

This document defines product requirements for **Vertex Voyage**, an interactive, simulation-first, gamified web lesson that teaches **Interior and Exterior Angles of Triangles and Polygons** to Grade 7 students (ages 12–13) worldwide. It is designed as the next lesson in Intellia SG's course library, to be hosted at `https://intelliasg.com/courses/grade-7-math/lessons/interior-exterior-angles/`, nested under the parent course page `https://intelliasg.com/courses/grade-7-math/`.

Unlike Intellia SG's existing Grade 1 lesson ("Equal Groups," which is written for a single home syllabus — Singapore MOE Primary 1), Vertex Voyage is built **global-first**: its curriculum mapping, characters, contexts, and units of measurement are designed to feel equally native to a student in Mumbai, Manchester, Manila, or Minneapolis, while still meeting the rigor of each major international syllabus (see §4).

The product is a self-contained React 18 (Vite) single-page application. Its **UI, component structure, phase model, gamification mechanics, and audio pipeline strictly mirror** the proven pattern at `https://equal-tau.vercel.app/` and its repository `https://github.com/dsamyak/equal` — down to the exact colour tokens, typography, glassmorphism card system, and ElevenLabs narration architecture (see §11–12). What is **new and unique to this product** is everything the topic demands: an original global-expedition story, an original cast of characters, an original 10-world map, an original 10-type procedurally-random question engine, and — critically — **four original interactive geometry simulations** purpose-built for angle theorems, replacing the reference's counting-and-grouping stations with drag-the-vertex, live-angle-sum, triangulation, and "walk-the-perimeter" simulations that exist nowhere in the reference product (see §8).

The module follows Intellia's proven **6-stage learner journey** — **Intro → Wonder → Story → Simulate → Play → Reflect** — which structurally guarantees the "learn first, then practice" sequence requested for this product: concepts are introduced (Wonder/Story) and explored hands-on (Simulate) *before* the student ever sees a scored practice question (Play).

> **Sourcing note:** This PRD and its companion TRD were produced after (a) fetching the live reference site, (b) cloning and reading the full reference repository — including its own PRD/TRD and production source (`index.css`, `App.jsx`, all phase and simulation components, the audio/narration pipeline, and the question-generation engine) — and (c) researching the angle-and-polygon strand across six global syllabi (§4). The exact live URL for `intelliasg.com/courses/grade-7-math` could not be crawled during research (the domain is not yet indexed/publicly reachable), so the lesson-URL convention below is inferred directly from the sibling Grade 1 lesson's own documented pattern, which is the most reliable evidence available. This is flagged again in §16 as an open item to confirm before launch.
> **Audio note:** No separate audio sample was attached to this conversation. "The audio should be like the provided file" has therefore been read as *the audio pipeline documented and implemented inside the provided reference repository* (ElevenLabs, a specific voice ID, specific style presets, a serverless proxy) — and that exact pipeline is specified in §11 and the TRD. If a specific voice sample exists, share it and the Voice ID/settings in §11 can be swapped without changing anything else in this spec.

---

## 2. Product Vision & Goals

### Vision
To make **interior and exterior angles** — one of the first genuinely *theorem-based* ideas a student meets in geometry — feel like a discoverable, provable fact rather than a memorised formula, by letting students **drag, break, rebuild, and walk around** triangles and polygons inside a globally-themed expedition, before ever facing a scored question.

### Goals

| Goal | Metric |
|---|---|
| Learning Completion | ≥ 85% of students complete all 6 phases |
| Practice Engagement | ≥ 90% attempt at least 10 practice questions |
| Score Achievement | Average Play-phase score ≥ 75% on first attempt |
| Session Duration | Average engagement ≥ 20 minutes per session |
| Curriculum Alignment | 100% of Learning Objectives (§4) covered across Story + Simulate + Play |
| Phase Progression | ≥ 80% of students reach the Play phase in a single session |
| Simulation Interaction Rate | ≥ 95% complete all 4 Simulate stations |
| Randomisation Integrity | 0% identical-parameter question repeats within a single 100-question session |
| Global Fit | 0 region-locked idioms, currencies, or imperial-only units in shipped content (metric-first, §13) |

---

## 3. Target Users

### Primary: Grade 7 Students (Age 12–13), Global
- Post-CPA (concrete-pictorial-abstract): ready for direct manipulation of abstract shapes, not just counting objects.
- Beginning to reason with **informal proof** ("convince me," "show why it's always true") — the level explicitly targeted by Common Core 8.G.A.5's "use informal arguments" language and Singapore's and Cambridge's approach to this strand.
- Comfortable with light algebra (solving `2x + 3x + 40 = 180`), which several question types deliberately exercise.
- Near-teen dignity matters: encouragement should read as *earned respect*, not toddler-style cheerleading (see tone notes in §11).
- Global and mixed-context: may be schooled in English as a second language; content should avoid slang, idiom, and culture-specific references that don't translate.

### Secondary: Parents & Teachers
- Assign as classwork, homework, or independent enrichment.
- Expect the lesson to map cleanly onto *their* local syllabus, whichever one that is — hence §4's multi-syllabus alignment table rather than a single-country claim.
- Monitor completion via the in-page phase tracker (no login/backend required for v1 — see §15).

### Tertiary: Intellia SG Curriculum & Engineering Teams
- Need this PRD/TRD pair to be buildable without further discovery — every mechanic, formula, colour token, and data shape is specified so implementation can start immediately (see TRD).

---

## 4. Global Curriculum Alignment

Vertex Voyage's content was scoped by extracting **only the interior/exterior-angle strand** from six major global syllabi — not their full curricula — so every fact, vocabulary term, and difficulty band below is directly traceable to real standards.

| System (Country/Region) | Where this topic sits | What it explicitly requires |
|---|---|---|
| **CBSE / NCERT (India)** | Class 7, Maths, Chapter 6 — *"The Triangle and its Properties"* | §6.4 Exterior Angle of a Triangle and its Property; §6.5 Angle Sum Property of a Triangle; triangle classification by sides/angles |
| **Singapore MOE** | Secondary 1 Mathematics (age 12–13), Geometry & Measurement strand | Explicit topic: *"Interior and Exterior Angles of Polygons"* — angle sum `(n−2)×180°`, exterior angles summing to 360°, angle properties of triangles and polygons |
| **Cambridge Lower Secondary → Cambridge IGCSE (0580)** | Stage 7–9 "Angles" strand, extended in IGCSE objectives **C4.6/C4.7** and **E4.6/E4.7** | Angle properties of regular and irregular polygons; sum of interior angles; each exterior angle of a regular polygon |
| **UK National Curriculum (KS3, Years 7–9)** | "Angles in polygons," explicitly built on Year 7 angle-facts work | `(n−2)×180°` interior sum; 360° exterior sum; regular-polygon each-angle formulas |
| **IB MYP** | Year 2 (~age 12–13), Geometry & Trigonometry branch, *Form* key concept | *"Calculate and use the sums of the interior and exterior angles of regular quadrilaterals, pentagons and hexagons"*; *"solve problems using properties of angles… of triangles and other polygons"* |
| **US Common Core** | Bridges **7.G.B.5** (Grade 7: supplementary, complementary, vertical, adjacent angles; solve for an unknown angle in a figure) → **8.G.A.5** (Grade 8: informal arguments for the triangle angle-sum and exterior-angle facts) | Flagged honestly: in the strict US sequence, the *full* triangle-sum/exterior-angle theorem is nominally an 8th-grade standard, reached via 7th-grade angle-relationship prerequisites. Many US programs (accelerated Grade 7, and every other system in this table) teach it directly in Grade 7 — which is why this product targets Grade 7 globally, while explicitly building the 7.G.B.5 prerequisite (supplementary/adjacent angles) into the Wonder/Story phases as scaffolding for US classrooms that need it. |

### Learning Objectives (LOs) Covered

| # | Learning Objective |
|---|---|
| LO1 | Recall and apply the Triangle Angle Sum Theorem: the three interior angles of any triangle sum to 180°. |
| LO2 | Classify triangles by angle (acute/right/obtuse) and by side (scalene/isosceles/equilateral), and connect the two classifications. |
| LO3 | Identify the exterior angle of a triangle at a given vertex and state the Exterior Angle Theorem (exterior angle = sum of the two remote interior angles). |
| LO4 | Use the linear-pair relationship: an exterior angle and its adjacent interior angle are supplementary (sum to 180°). |
| LO5 | Derive and apply the polygon interior-angle-sum formula `(n − 2) × 180°` via triangulation from one vertex. |
| LO6 | Calculate each interior and each exterior angle of a **regular** polygon: `(n−2)×180°/n` and `360°/n`. |
| LO7 | State and apply the fact that the exterior angles of *any* convex polygon sum to 360°, regardless of the number of sides. |
| LO8 | Set up and solve simple linear equations to find an unknown angle expressed algebraically (e.g., angles `x`, `2x`, `x+10`). |
| LO9 | Apply angle-sum and exterior-angle facts to real-world contexts (architecture, navigation, tiling, sport, design). |
| LO10 | Identify and correct common misconceptions: that the exterior angle is the full reflex angle at a vertex, and that "two exterior angles exist at each vertex" doesn't contradict the sum-of-360° rule (only one per vertex is used in the theorem). |

### Number/Angle Ranges by Difficulty

| Band | Angle values | Shape range | Algebra | Direction |
|---|---|---|---|---|
| Easy | Whole degrees, 10°–170°, steps of 5° | Triangle → hexagon (n = 3–6) | None | Forward only (find the missing angle/sum) |
| Medium | Whole degrees, 5°–175° | Up to n = 10 | Single-variable, 1–2 terms (`2x`, `x+20`) | Includes one reverse step (given the sum/angle, find *n*) |
| Hard | Whole degrees, mixed with algebra | Up to n = 12 | 2–3 terms, may include subtraction (`3x − 10`) | Multi-step, combines two facts (e.g., exterior-angle theorem *then* solve for *x*); reverse by default |

> **Generation-integrity rule** (carried into the TRD): every "reverse" question (find *n* from a sum, find *n* from a regular-polygon angle) is generated **backwards** — pick a valid whole-number *n* first, compute the resulting value, *then* write the question — so the answer is guaranteed to be a whole number every time.

### Vocabulary (used consistently across Story, Simulate and Play)
`interior angle` · `exterior angle` · `vertex / vertices` · `remote (non-adjacent) interior angles` · `angle sum` · `linear pair` · `supplementary angles` · `convex polygon` · `regular polygon` · `irregular polygon` · `n-gon` · `triangulation` · `diagonal` · `Exterior Angle Theorem` · `Angle Sum Theorem` · `acute / right / obtuse / straight angle` · `scalene / isosceles / equilateral triangle` · `tessellation`

---

## 5. Product Narrative — World, Characters & Mascot

### Premise
The player joins the **Junior Global Explorers Club**, a fictional international kids' expedition team. Their guide is **Proto**, a small hovering drone shaped like a cross between a compass and a protractor, whose glowing amber arc "face" can literally display live degree readings — Proto *is* a protractor, which doubles as a running visual motif throughout the product. Proto's navigation core — the **Vertex Map** — has scattered its coordinates across ten famous places around the world, each hidden inside a structure built from triangles or polygons. To recover each coordinate, the team must work out a missing angle.

This premise gives every phase a natural reason to visit real, recognisable global structures (a truss tower, a sports stadium roof, a mosaic courtyard, a hiking trail) without turning any single culture into a caricature — the focus stays on **the structure and the math**, not stereotyped depictions of people.

### Cast (Global Explorers)
A deliberately international, no-stereotype roster used throughout the Story panels *and* the Play-phase word problems (replacing the reference lesson's single-country name pool with a broader set appropriate to a global audience):

`John` · `Sarah` · `Mike` · `Sofia` · `Diego` · `Yuki` · `Aisha` · `Priya` · `Lucas` · `Noah` · `Emma` · `Kwame`

Names are used as first names only, in neutral contexts (building, measuring, exploring, designing) — no nationality stereotypes, accents, or dialect are written into their dialogue; all characters speak the same clear, standard narration register.

### Mascot: Proto
| Attribute | Spec |
|---|---|
| Form | Small hovering holo-drone; body reads as a stylised protractor/compass hybrid |
| Signature feature | Glowing amber arc "face" that animates to show a live degree value when relevant |
| Moods | `idle` · `curious` · `thinking` · `happy` · `celebrating` · `encouraging` (same state model as the reference mascot, new character design) |
| Voice | ElevenLabs narration, see §11 |
| Appears in | Wonder hook, every Story panel, Simulate feedback, Play correct/incorrect feedback, Reflect closing |

### Story Beats (expanded in §7)
1. **The Signal** — Proto contacts the team: the Vertex Map is broken into 10 pieces, scattered globally.
2. **Angles 101** — quick recap of angle types (acute/right/obtuse) as shared "tools" the team will need.
3. **The First Piece — Triangle Sum** — a triangular truss is missing one measurement; the team discovers all triangle angles always add to 180°.
4. **Proof by Tearing** — an animated "tear the three corners off and line them up" moment shows *why* it's always 180°, not just that it is.
5. **The Second Piece — Exterior Angles** — a hiking-trail signpost reveals the Exterior Angle Theorem: the outside angle equals the sum of the two far-away inside angles.
6. **The Third Piece — Polygon Interior Sum** — a pentagon-shaped plaza is triangulated live, revealing `(n−2)×180°`.
7. **The Fourth Piece — Walking Full Circle** — the team walks the perimeter of a plaza, turning at each corner; by the time they're back where they started, they've turned exactly 360° — proving the exterior-angle-sum rule kinesthetically.
8. **Assemble & Explore** — Proto reassembles enough of the map to unlock the Simulate stations.

---

## 6. The 6-Phase Learner Journey (Intellia Model)

```
┌──────────────────────────────────────────────────────────────────────────┐
│  INTRO SCREEN → Progress map (6-stage tracker, top bar)                  │
│  "The Vertex Map is broken! Help Proto and the Global Explorers find     │
│  every missing angle before the expedition can continue." 🧭             │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  PHASE 1 — WONDER  (≈1–2 min)                                            │
│  Hook: Sarah is building a triangular kite frame. She knows two angles — │
│  but the shop is out of protractors. Can she find the third angle        │
│  WITHOUT measuring it?                                                   │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  PHASE 2 — STORY  (≈4–5 min, 8 panels)                                   │
│  Narrative introduces the team, then reveals — in order — the Triangle   │
│  Angle Sum Theorem, an informal proof, the Exterior Angle Theorem, the   │
│  polygon interior-angle-sum formula, and the 360° exterior-angle-sum     │
│  fact. LEARNING HAPPENS HERE, BEFORE ANY SCORED QUESTION.                │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  PHASE 3 — SIMULATE  (≈8–10 min)                                         │
│  4 original interactive stations — drag vertices, watch angle sums stay  │
│  invariant, triangulate a polygon live, walk a robot around a perimeter  │
│  and watch the turns add to exactly 360°. Discovery-based, no scoring.   │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  PHASE 4 — PLAY  (≈10–12 min)                                            │
│  IntelliPlay™ Level: 100-question session across 10 worlds (10 Qs each), │
│  every question procedurally randomised. World unlocks at ≥6/10 correct. │
│  Stars, XP, streak fire, and badges active.                              │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  PHASE 5 — REFLECT  (≈1–2 min)                                           │
│  Journal prompt + XP/badge summary + "Vertex Map — Complete!" celebration│
└──────────────────────────────────────────────────────────────────────────┘
```

This ordering is the mechanism that guarantees the requested **"learning first, then practice"** flow: Wonder and Story teach every fact; Simulate lets the student *use* every fact hands-on with zero scoring pressure; only then does Play introduce graded, randomised questions.

---

## 7. Phase-by-Phase Design — Intro, Wonder, Story

### 7.1 Intro Screen
- Title card: *"Vertex Voyage — The Great Angle Expedition."*
- 6-dot phase tracker (matching the reference's top journey bar exactly, relabelled for this lesson's phases).
- Proto introduces itself with one line of narration, then a **Start Expedition** button.
- A locked "Vertex Map — World Champion Explorer" badge is shown greyed-out as a completion goal, visible from the very first screen (mirrors the reference's pattern of showing the end-goal badge early).

### 7.2 Wonder (Hook)
- Visual: Sarah, mid-build on a triangular kite frame; two angle values are labelled on-screen (e.g., 55° and 65°), the third is a large glowing "?".
- Narration (Proto, `question` style): *"Sarah knows two angles of her kite frame. Is there a way to find the third — without a protractor?"*
- No answer is given yet — the hook exists purely to create the question that Story will answer. This directly mirrors the reference's Wonder-phase purpose (curiosity before instruction).

### 7.3 Story (8 illustrated panels)

| # | Title | Core teaching point | Key on-screen line |
|---|---|---|---|
| 1 | *The Signal* | Introduce Proto + the Global Explorers premise | "The Vertex Map is broken into ten pieces — one for every angle mystery on Earth." |
| 2 | *Angle Toolkit* | Recap acute/right/obtuse/straight angles (prerequisite refresher) | "Every angle we'll meet is one of these four — knowing them is our first tool." |
| 3 | *Sarah's Kite, Solved* | Triangle Angle Sum Theorem (LO1) | "Every triangle's three angles always add up to exactly 180°. Always." |
| 4 | *Proof by Tearing* | Informal proof — animated paper-tear-and-line-up | "Tear off the three corners and line them up — they always make a straight line: 180°." |
| 5 | *The Trail Sign* | Exterior Angle Theorem (LO3, LO4) | "The angle outside equals the sum of the two angles furthest away inside." |
| 6 | *Sofia's Kite-Frame Twist* | Triangle classification (LO2) | "Acute, right, or obtuse — a triangle's *widest* angle tells you its type." |
| 7 | *The Pentagon Plaza* | Polygon interior-angle-sum via triangulation (LO5, LO6) | "Split any polygon into triangles from one corner — each triangle adds 180°." |
| 8 | *The Full-Circle Walk* | Exterior angles of a polygon sum to 360° (LO7) | "Walk all the way around any shape, turning at every corner — you always turn exactly one full circle." |

Each panel follows the reference's proven layout: image/illustration zone → title → revealed narration text → a highlighted one-line takeaway → Proto's speech-bubble reaction — with the same slide-in/flip transition and progress-dot footer as the reference `StoryPhase.jsx`.

---

## 8. Simulation Design (Detailed) — 4 Unique Stations

This is the section where Vertex Voyage is **deliberately and substantially different** from the reference product. The reference's three Grade-1 stations (drag-objects-into-circles, spot-the-equal-picture, fill-the-blank) suit *counting*; they do not suit *angle theorems*. Grade 7 students are ready for **direct manipulation of live geometry** — so every station below lets the student drag real vertices and watch a real theorem hold up in real time, which is the strongest form of simulation-based learning for this topic.

All four stations share one interaction model: an SVG canvas with draggable vertex handles (mouse + touch), a live numeric angle read-out at each vertex, and a "why is this always true?" reveal the student can trigger on demand. Full technical spec (angle math, drag constraints, animation) is in the TRD §5–7.

### 8.1 Station 1 — "The Triangle Workshop" (Angle Sum Invariant)
- **Goal:** LO1 — prove, by direct manipulation, that a triangle's interior angles always sum to 180°.
- **Visual:** A large triangle with three draggable vertices. Each interior angle shows a coloured arc and a live degree readout. A running total ("A + B + C = 180°") is pinned at the top and never changes, no matter how the triangle is reshaped.
- **Interaction:** Drag any vertex freely (a minimum-angle clamp prevents the triangle from collapsing to a line). Watching the total stay locked at 180° *is* the discovery.
- **"Show me why" reveal:** A button triggers the animated tear-and-rearrange proof from Story panel 4, replayed on the student's own current triangle shape (not just the story's example) — reinforcing that the proof works for *any* triangle, not a special one.
- **Round structure:** 3 rounds, each starting from a different randomly-generated triangle shape (acute, right, then obtuse), so the student personally verifies the invariant across all three triangle types.

### 8.2 Station 2 — "Exterior Angle Detective" (Exterior Angle Theorem)
- **Goal:** LO3, LO4, and directly targets the two documented misconceptions in LO10.
- **Visual:** One side of the triangle is extended past a vertex, forming a visible exterior angle. The two **remote interior angles** are highlighted in one colour; the exterior angle is highlighted in a second colour. A live equation reads: `exterior = remote₁ + remote₂`.
- **Interaction:** Dragging any vertex updates all values live. An "unfold" animation visually slides the two remote-angle arcs across the triangle to physically merge into the exterior-angle arc — a direct visual proof of the theorem, not just a stated equation.
- **Misconception check built in:** A toggle labelled "Show the whole outside" briefly reveals the *reflex* angle at that vertex alongside the true exterior angle, with a short callout — "This is NOT the exterior angle we mean — that one is." This directly and pre-emptively corrects the "exterior angle = whole reflex angle" misconception identified in curriculum research (§4, LO10).
- **Round structure:** 3 rounds; round 3 extends a different side than rounds 1–2, so the student sees the theorem hold from every vertex, not just one.

### 8.3 Station 3 — "The Polygon Builder" (Interior Angle Sum via Triangulation)
- **Goal:** LO5, LO6 — build the formula `(n−2)×180°`, don't just state it.
- **Visual:** A shape-side stepper (3–12 sides). Changing it redraws a regular polygon of that size. A **"Triangulate!"** button fans diagonals out from one vertex one at a time, and each new triangle flashes "+180°" as it appears, accumulating into a running sum that lands exactly on `(n−2)×180°`.
- **Interaction:** After triangulating, a toggle switches the same polygon to **irregular** mode, letting the student drag its vertices freely (with a convexity guard so the shape can't fold into itself). The interior-angle sum stays exactly the same as the regular version for the same *n* — proving the formula depends only on the number of sides, not the shape.
- **Regular-polygon readout:** A side panel shows the derived "each interior angle" value (`sum ÷ n`) updating live as *n* changes, connecting LO5 directly to LO6.
- **Round structure:** Guided rounds at n = 4, 5, 6 (quadrilateral, pentagon, hexagon), then a free-play round where the student picks any n from 3–12.

### 8.4 Station 4 — "The Full-Turn Challenge" (Exterior Angle Sum = 360°)
- **Goal:** LO7 — the most memorable and least intuitive fact in the unit, taught kinesthetically.
- **Visual:** A small rover icon sits on one vertex of a chosen polygon (regular or, after unlocking, irregular/convex). A circular "turn dial" sits beside the shape, starting at 0°.
- **Interaction:** Pressing **Walk** animates the rover moving edge-by-edge around the perimeter; at each vertex it visibly *rotates* by that vertex's exterior angle, and the turn dial fills by the same amount. By the time the rover returns to its starting edge and heading, the dial always reads **exactly 360°** — for a triangle, a hexagon, a 12-gon, or a hand-dragged irregular convex shape.
- **Why it matters pedagogically:** This is the single most convincing simulation in the product, because "one full turn is 360°" is something students already know from everyday life (a full spin) — the simulation transfers that intuition directly onto the polygon-exterior-angle rule, rather than asking students to accept it as an abstract formula.
- **Round structure:** Triangle → hexagon → student-chosen shape (regular or irregular, 3–10 sides) → free exploration.

### 8.5 Cross-Station Requirements
- All four stations use the **same drag-and-recompute engine** (one shared component, parameterised — see TRD §7) so behaviour, touch targets, and feedback language are consistent.
- No station is scored; all feedback is exploratory ("Nice — try dragging that corner further and watch what happens") rather than correct/incorrect, matching the reference's "no wrong answers in Simulate" philosophy.
- Proto narrates each station's instruction and reacts to milestones (first full drag, first successful triangulation, first completed 360° walk).
- A student must interact with all 4 stations at least once to unlock Play — mirroring the reference's "complete all stations to advance" gate.

---

## 9. Practice Engine & Question Bank Design

### 9.1 Requirement: Every Question Is Procedurally Random
Practice questions are **not** drawn from a fixed list and shuffled — they are **generated fresh, every time**, from parametric templates (exact algorithm in TRD §6). This satisfies the explicit requirement that "every question should be random": two students (or the same student replaying a world) will never see identical numbers in the same question slot.

### 9.2 Question Types (10 types)

| Type | Focus | Example |
|---|---|---|
| Q1 | Triangle angle sum — direct | Two angles of a triangle are 48° and 77°. Find the third. |
| Q2 | Triangle angle sum — algebraic | A triangle's angles are `x`, `2x`, and `3x`. Find each angle. |
| Q3 | Triangle classification | A triangle has angles 40°, 60°, 80°. Is it acute, right, or obtuse? |
| Q4 | Exterior Angle Theorem — forward | The two remote interior angles are 35° and 68°. Find the exterior angle. |
| Q5 | Exterior Angle Theorem — reverse | An exterior angle is 112°; one remote interior angle is 47°. Find the other. |
| Q6 | True/False misconception check | "An exterior angle is always the reflex angle at that vertex." True or False? |
| Q7 | Polygon interior-angle sum | Find the sum of interior angles of a regular octagon (n = 8). / Given a sum of 900°, find n. |
| Q8 | Regular polygon each-angle | Find each interior *and* exterior angle of a regular decagon (n = 10). |
| Q9 | Polygon exterior-angle sum | Four exterior angles of a pentagon are 70°, 75°, 68°, 72°. Find the fifth. |
| Q10 | Real-world word problem | Mixed context, drawn from the pool in §13, using the global name cast from §5. |

### 9.3 Distribution by Difficulty (per type, out of 10 questions)

| Type | Easy | Medium | Hard |
|---|---|---|---|
| Q1 | 5 | 3 | 2 |
| Q2 | 2 | 4 | 4 |
| Q3 | 5 | 3 | 2 |
| Q4 | 5 | 3 | 2 |
| Q5 | 3 | 4 | 3 |
| Q6 | 4 | 4 | 2 |
| Q7 | 3 | 4 | 3 |
| Q8 | 2 | 4 | 4 |
| Q9 | 4 | 4 | 2 |
| Q10 | 2 | 4 | 4 |
| **Total (100)** | **35** | **37** | **28** |

### 9.4 World Map — 10 Worlds, One Global Landmark Each

Each world is a themed set of 10 questions leaning on one primary question type, tying the "global countries" requirement directly into the gameplay itself (structures and traditions, never people, are the theme):

| World | Name | Region | Primary Focus |
|---|---|---|---|
| 1 | Giza Triangle Camp | Egypt | Q1 — triangle angle sum, easy |
| 2 | Paris Truss Tower | France | Q1 + Q3 — sum & classification |
| 3 | Tokyo Kite District | Japan | Q2 — algebraic triangle angles |
| 4 | Sydney Sail Bay | Australia | Q4 — exterior angle theorem (forward) |
| 5 | Swiss Switchback Trail | Switzerland | Q5 + Q6 — reverse theorem & misconceptions |
| 6 | Washington Pentagon Plaza | USA | Q7 — polygon interior sum |
| 7 | Marrakech Mosaic Souk | Morocco | Q8 — regular polygon each-angle (real tessellating-tile tradition) |
| 8 | Rio Carnival Circuit | Brazil | Q9 — polygon exterior-angle sum |
| 9 | Mumbai Market Grid | India | Q10 — mixed word problems |
| 10 | Vertex Summit — Global Finale | — | All 10 types, hardest band, celebration |

Unlock gate: ≥ 6/10 correct (1-star minimum) to advance. A 3-star clear unlocks a hidden 3-question **Bonus Challenge** in that world (matching the reference's bonus-challenge mechanic).

---

## 10. Gamification Design

### 10.1 Reward System
| Mechanic | Rule |
|---|---|
| XP | 10 XP first-try correct · 5 XP correct after a hint · +5 streak bonus once streak ≥ 5 |
| Stars per world | ≥ 90% → 3 ⭐ · ≥ 70% → 2 ⭐ · ≥ 50% → 1 ⭐ · below → 0 |
| Streak 🔥 | Live counter for consecutive correct answers, resets to 0 on a miss |
| Hearts ❤️ | 3 lives per world; reaching 0 ends that world attempt early (no permanent penalty — retry any time) |

### 10.2 Badges (11)
| Badge | Unlock condition |
|---|---|
| 🧭 Vertex Recruit | Complete Wonder + Story |
| 📐 Angle Sum Master | Complete the Triangle Workshop station |
| 🔻 Exterior Detective | Complete the Exterior Angle Detective station |
| 🏛️ Polygon Architect | Complete the Polygon Builder station |
| 🔄 Full Circle | Complete the Full-Turn Challenge station |
| 🌍 Globe Trotter | Clear all 10 worlds |
| 💯 Perfect Vertex | Score 10/10 in any single world |
| 🔥 Angle Streak | Reach a 10-answer correct streak |
| 🧮 Algebra Angler | Answer 5 Q2 (algebraic) questions correctly |
| 🕵️ Error Spotter | Answer 5 Q6 (misconception) questions correctly |
| 🏆 World Champion Explorer | Complete all 6 phases — the full-journey badge shown locked from the Intro screen |

### 10.3 Feedback Mechanics (matches reference's encouragement-first model, retuned for age 12–13)
- **Correct:** Brief bounce + Proto's arc flashes green + XP floats up + streak increments. Voice line register example: *"Nailed it — that's the Exterior Angle Theorem in action."* (Respectful, specific, not baby-talk.)
- **Incorrect (attempt 1):** Gentle shake + Hint 1 (conceptual nudge, no numbers given away).
- **Incorrect (attempt 2):** Hint 2 (points at the specific diagram element/formula to use).
- **Incorrect (attempt 3):** Full worked explanation shown and read aloud; no score penalty — encouragement only, matching the reference's no-negative-scoring philosophy.

---

## 11. Audio & Narration Requirements

**No separate audio file was attached to this conversation.** This specification therefore mirrors — exactly — the ElevenLabs pipeline actually implemented in the reference repository (`src/utils/audio.js`, `api/elevenlabs.js`), rather than guessing at a new one. Full technical detail (settings tables, code) is in TRD §10.

| Requirement | Spec |
|---|---|
| Provider | ElevenLabs only — no browser Web Speech API fallback (matches reference exactly) |
| Voice | Same Voice ID as the reference pipeline, `eleven_multilingual_v2` model |
| Delivery | Server-side proxy (hides the API key), response cached client-side by exact text string |
| Playback | HTML5 `Audio` element, segment-by-segment with next-segment preloading for gap-free narration |
| Sound effects | Synthesised tones (Web Audio oscillator), not audio files — correct / wrong / badge / click / streak, matching reference |
| Style presets | `statement`, `question`, `instruction`, `encouragement`, `emphasis`, `thinking`, `celebration` — same seven presets and mapped voice-setting values as the reference |
| Text/audio parity | Every narrated line must exactly match its on-screen text, word for word — the reference's "1:1 strict parity rule," carried over unchanged |

**Tone adaptation for Grade 7 (age 12–13):** narration should sound like a sharp, friendly expedition guide talking to a capable near-teen, not a caregiver talking to a six-year-old. Concretely: fewer exclamation points, specific praise ("that's the Exterior Angle Theorem" beats "you're a superstar!"), slightly faster pacing, and light wit is welcome ("Proto's compass just spun in a full circle — literally"). **Open item:** the team may want to A/B test a second, slightly more mature ElevenLabs voice against the reference's existing voice for this older audience — flagged in §16, not blocking.

---

## 12. UX & Visual Design Requirements

### 12.1 Visual Theme — Mirrors the Reference Exactly
| Element | Spec (extracted directly from the reference's production CSS) |
|---|---|
| Overall mood | Dark cosmic gradient background (near-black navy → deep purple), glassmorphism cards (blurred, translucent) |
| Primary accent | Gold/amber (`#ffc107` family) for CTAs, active states, XP, stars |
| Success / error | Green family for correct, red/coral family for incorrect |
| Typography | Display font: **Fredoka** (headings, buttons, numbers) · Body font: **Nunito** (paragraph text) — both via Google Fonts, exactly as the reference loads them |
| Shape language | Large rounded corners (8/16/24/32px scale), soft glowing shadows, pill-shaped buttons and badges |
| Motion | CSS-keyframe bounce/shake/slide/fade — no external animation library, matching the reference's dependency-light approach |

Full hex-value token table and ready-to-use CSS variables are provided in TRD §11 so implementation can copy them directly rather than re-deriving them from screenshots.

### 12.2 One Deliberate, Flagged Addition
Angle diagrams need at least one more distinguishable colour than the reference's palette provides (to tell "this interior angle" from "that remote angle" from "the exterior angle" at a glance). A single new token — a teal/cyan accent — is added *alongside*, never in place of, the existing palette, used exclusively for angle-arc colour-coding in the Simulate stations. This is the one place this product's visual system is not a byte-for-byte copy of the reference, and it exists because the reference never needed to colour-code more than two states at once.

### 12.3 Layout Structure (mirrors the reference exactly)
- **Top bar:** Intellia logo · lesson title · 6-phase dot tracker.
- **Main area:** Phase content, responsive, smooth phase-to-phase transitions.
- **Fixed controls:** Audio mute toggle (top-right), Home button (top-left) — same placement and styling as reference.
- **Bottom HUD (Play phase):** XP · hearts · streak fire — identical layout to reference's HUD.

### 12.4 Accessibility
- Minimum 44×44px tap targets on every interactive element (vertex-drag handles included — a larger invisible hit-area sits over the visible handle).
- WCAG AA colour contrast on all text.
- Every drag interaction has a tap-based fallback (tap a vertex, then tap a target position) for accessibility and for devices without reliable drag support.
- Keyboard navigation (Tab + Enter/Arrow keys) for all non-drag interactions; arrow-key nudge as a keyboard alternative to dragging vertices.
- Colour is never the only signal — every colour-coded angle also carries a text label and a degree value.

### 12.5 Responsive Design
Primary: tablet (768px+, classroom context) · Secondary: desktop (1024px+) · Tertiary: mobile (375px+, stacked single-column, simulation canvases scale down but remain drag-usable).

---

## 13. Content & Localization Requirements

### 13.1 Word Problem Templates (Q10)
```
[Name] is [building/measuring/designing] a [object] shaped like a [triangle/regular n-gon].
[He/She] knows [given angle(s)]. What is [missing angle]?
```
Context pool (chosen to be recognisable worldwide, not tied to one country): kite frames, roof trusses, bridge trusses, road signs (stop-sign octagon, yield-sign triangle), sports-field markings, football/soccer-ball panels, playground climbing frames, skateboard ramps, garden beds, floor-tiling patterns, pennant flags, bicycle-wheel spokes, picture-frame corner (mitre) cuts, hiking-trail direction changes, drone flight-path turns.

### 13.2 Units & Localization
- All measurements in **degrees** (universal) — no length units needed for this topic, sidestepping metric/imperial conflicts entirely.
- Names drawn only from the global roster in §5; no region-specific slang, idiom, or currency appears anywhere in content.
- English is the v1 language; copy is written in plain, idiom-free sentences so it translates cleanly if localization is added later (flagged as an open question in §16).

### 13.3 Hint-Writing Rules
- **Hint 1:** points at the *concept* to use ("Remember — every triangle's angles add to 180°"), never gives a number.
- **Hint 2:** points at the *specific diagram element or formula slot* to use next.
- **Full explanation** (after 3 misses): complete worked solution, read aloud, framed as teaching rather than correcting.
- Q6 (misconception) items must directly reference one of the two documented misconceptions in LO10 in their explanation text, so the correction, not just the correct answer, is delivered.

---

## 14. Success Criteria (v1.0)

| Criterion | Target |
|---|---|
| All 100 Play-phase questions render correctly, fully randomised | ✅ Required |
| All 4 Simulate stations functional (drag + touch fallback) | ✅ Required |
| All 6 phases navigable end-to-end | ✅ Required |
| Gamification (XP, stars, hearts, streak, 11 badges) working | ✅ Required |
| 10-world map progression logic correct | ✅ Required |
| ElevenLabs audio plays for all phase narration; text/audio parity holds | ✅ Required |
| Mobile/tablet/desktop responsive layout | ✅ Required |
| At least the CBSE, Singapore MOE, Cambridge, and IB MYP objectives in §4 fully covered | ✅ Required |
| Loads in < 2 seconds (Vite production build) | ✅ Required |
| WCAG AA accessible | ✅ Required |
| UI matches `equal-tau.vercel.app` design tokens exactly (bar the one flagged addition in §12.2) | ✅ Required |
| Hosted correctly at the confirmed `intelliasg.com` Grade 7 lesson URL | ✅ Required (pending §16 confirmation) |

---

## 15. Out of Scope (v1.0)

- Teacher dashboard / backend analytics
- Student login or cross-device account persistence
- Multiplayer or class-vs-class competition
- Parent progress-report emails
- Printable worksheet export
- Non-convex (concave) polygon simulation, 3D geometry, trigonometry, or circle theorems
- Full two-column formal geometric proofs (kept informal/visual, matching the grade-level "informal argument" standard used across §4's syllabi)
- Languages other than English

---

## 16. Assumptions, Open Questions & Risks

### Assumptions
- Students have prior, lighter exposure to angle types (acute/right/obtuse) and basic protractor use from earlier grades — Story panel 2 gives a brief refresher rather than teaching this from zero.
- Devices support both touch and mouse input; no drag interaction is the *only* way to complete a station (tap-fallback always exists).
- Hosting follows the same WordPress + LMS embed pattern documented for the Grade 1 sibling lesson.
- No login is required for v1, matching the reference's session-based (localStorage) approach.

### Open Questions
- **Confirm the live URL/slug** for the Grade 7 course and this lesson — the domain could not be crawled during this research; §1's proposed URL follows the sibling lesson's own documented convention and should be verified before launch.
- Keep the reference's existing ElevenLabs voice, or A/B test a second, more mature-register voice for a 12–13-year-old audience (§11)?
- Is a teacher-facing "answer key / notes" companion PDF wanted? (Currently out of scope, §15.)
- Any localization beyond English planned for a later version?

### Risks & Mitigations
| Risk | Mitigation |
|---|---|
| Procedurally-generated word problems could drift into a region-specific idiom or context over time as content is extended | Name/context pool (§5, §13) is reviewed for global neutrality; new contexts added to the pool must pass the same check |
| Vertex-dragging could produce a degenerate (collapsed) or self-intersecting polygon, especially on small touchscreens | Minimum-angle and convexity guards on every drag, specified in TRD §5 |
| ElevenLabs cost/latency at scale, especially for dynamically-narrated random practice questions | Pre-generate and cache all fixed-phrase narration (Story, instructions, feedback); only per-question text hits the API dynamically, exactly as the reference's `audioMap` strategy already does |
| A single new colour token (§12.2) could be seen as breaking "strict" visual parity | Flagged explicitly and scoped to angle-diagram-only usage; every other token, font, radius, and shadow is unchanged from the reference |

---

## 17. Appendix

### 17.1 Reference Material Consulted
- Live reference product: https://equal-tau.vercel.app/
- Reference repository (cloned and read in full, including its own PRD/TRD and production source): https://github.com/dsamyak/equal
- Sibling lesson's documented parent course & URL pattern: `https://intelliasg.com/courses/grade-1-math/` → `.../lessons/equal-groups/`
- CBSE/NCERT Class 7 Maths, Chapter 6 — "The Triangle and its Properties"
- Singapore MOE Secondary 1 Mathematics — Geometry & Measurement strand
- Cambridge Lower Secondary Framework & Cambridge IGCSE (0580) objectives C4.6/C4.7, E4.6/E4.7
- UK National Curriculum, Key Stage 3, "Angles in polygons"
- IB MYP Year 2 Mathematics, Geometry & Trigonometry branch
- US Common Core State Standards, 7.G.B.5 and 8.G.A.5

### 17.2 Glossary
See the vocabulary list in §4. Full worked-example definitions for each term appear in Story panels 2, 3, 5, 7, and 8.

---

*Document Version 1.0 | September 2026 | Intellia SG — Grade 7 Math | Reference UI: https://equal-tau.vercel.app/ | Reference Repo: https://github.com/dsamyak/equal | Parent Course: https://intelliasg.com/courses/grade-7-math/ | Companion document: `Vertex-Voyage_Grade7-Angles_TRD.md`*
