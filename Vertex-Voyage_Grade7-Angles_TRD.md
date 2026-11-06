# Technical Requirements Document (TRD)
# Vertex Voyage — Interior & Exterior Angles of Triangles and Polygons
### Grade 7 Math · Intellia SG · Global Curriculum Edition

| Field | Detail |
|---|---|
| **Document Version** | 1.0 — September 2026 |
| **Companion Document** | `Vertex-Voyage_Grade7-Angles_PRD.md` |
| **Reference UI (mirror exactly)** | https://equal-tau.vercel.app/ |
| **Reference Repo (structure mirrored)** | https://github.com/dsamyak/equal |
| **Proposed Lesson URL** | https://intelliasg.com/courses/grade-7-math/lessons/interior-exterior-angles/ |
| **Parent Course Page** | https://intelliasg.com/courses/grade-7-math/ |

---

## Table of Contents
1. Technical Overview
2. Technology Stack
3. Project Structure
4. Application State Architecture
5. Geometry Engine (Angle Math)
6. Question Data Model & Randomisation Engine
7. Simulation Components — Detailed Spec
8. Practice / Play Engine Implementation
9. Gamification Implementation
10. Audio & Narration System
11. Design System / CSS Tokens
12. Data Persistence
13. Performance Requirements
14. Accessibility Requirements
15. Browser & Device Support
16. Deployment Pipeline & Embedding
17. QA Checklist
18. Appendix — Key Code Reference

---

## 1. Technical Overview

This document specifies the architecture, geometry engine, component design, data models, randomisation logic, gamification implementation, audio pipeline, and quality bar for **Vertex Voyage**, the Grade 7 interactive lesson module covering Interior and Exterior Angles of Triangles and Polygons.

The module is a **React 18 application (Vite)**, structured to mirror the reference repository `https://github.com/dsamyak/equal` file-for-file where the pattern applies, and styled to reproduce `https://equal-tau.vercel.app/` design tokens exactly (one flagged addition, §11.2). It will be embedded at:

```
https://intelliasg.com/courses/grade-7-math/lessons/interior-exterior-angles/
```

Everything in this document that is **structural** (state pattern, file layout, audio pipeline, CSS tokens, gamification formulas) is taken directly from what was verified by cloning and reading the reference repository's actual production code — not from its own TRD's aspirational proposals where the two differ. Everything that is **topical** (the geometry engine in §5, the question generators in §6, the four simulation stations in §7) is original, purpose-built for this subject, and does not exist in the reference product.

---

## 2. Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| UI Framework | React 18 (JSX, Vite 6) | Matches the reference repo's actual `package.json` exactly |
| State Management | `useState` + `useCallback` at the `App.jsx` root, local `useState` per phase/component | Matches the reference's **actual** implementation (simpler than its own TRD's proposed `useReducer`, which was not what was built) |
| Styling | Plain CSS with CSS custom properties (`:root` tokens), one global stylesheet | Matches the reference exactly — **no Tailwind** despite it being mentioned in the reference's own TRD; the shipped `package.json` confirms plain CSS was used |
| Icons | Emoji (primary, matches reference) + `lucide-react` where a crisper line icon is needed | Matches reference dependency list |
| Animation | CSS keyframes + transitions only | No animation library, matching reference's dependency-light approach |
| Geometry Rendering | Inline SVG (React), coordinate math in plain JS | Matches reference's SVG-diagram approach; extended here with drag/pointer handling (new — the reference has no draggable geometry) |
| Persistence | `localStorage` | Session state only, no backend, matching reference |
| Audio (voice) | ElevenLabs API via a serverless proxy | Matches reference's `api/elevenlabs.js` pattern exactly |
| Audio (SFX) | Web Audio API oscillator tones | Matches reference's `sounds` module exactly — no external sound files |
| Audio (playback) | HTML5 `Audio` API | Matches reference exactly |
| Math | Vanilla JS (vector/trigonometric functions written locally, §5) | No geometry library needed; keeps the bundle small |
| Build Tool | Vite 6 | Matches reference `vite.config.js` |
| Fonts | Google Fonts: **Fredoka** (display) + **Nunito** (body), loaded via `<link>` in `index.html` | Matches reference exactly |

---

## 3. Project Structure

Mirrors the reference repo's **actual, shipped** flat-component layout (not its own TRD's proposed deep nesting, which was simplified away during real implementation) — extended with the new files this topic requires (in **bold**).

```
vertex-voyage/
├── public/
│   └── images/
│       ├── mascot-idle.svg / mascot-happy.svg / mascot-thinking.svg / mascot-celebrate.svg
│       ├── story_signal.png ... story_fullcircle.png   (8 story illustrations)
│       └── world-map-bg.svg
├── src/
│   ├── main.jsx                        # React entry point
│   ├── App.jsx                         # Root: phase state machine (useState, matches reference pattern)
│   ├── index.css                       # Global styles + design tokens (§11)
│   ├── components/
│   │   ├── FloatingNumbers.jsx         # Ambient background motif (reused pattern)
│   │   ├── IntroScreen.jsx
│   │   ├── WonderPhase.jsx
│   │   ├── StoryPhase.jsx              # 8 panels (vs. reference's 6)
│   │   ├── SimulatePhase.jsx           # Station router (4 stations, vs. reference's 3)
│   │   ├── **simulations/**
│   │   │   ├── **TriangleWorkshop.jsx**        # Station 1 — angle sum invariant
│   │   │   ├── **ExteriorAngleDetective.jsx**  # Station 2 — exterior angle theorem
│   │   │   ├── **PolygonBuilder.jsx**          # Station 3 — triangulation
│   │   │   └── **FullTurnChallenge.jsx**       # Station 4 — 360° walk
│   │   ├── **DraggableVertexCanvas.jsx**       # Shared SVG drag engine used by all 4 stations
│   │   ├── PlayPhase.jsx               # World map + question runner
│   │   ├── QuestionRenderer.jsx        # Polymorphic dispatcher → type-specific renderer
│   │   ├── ReflectPhase.jsx
│   │   └── EqualGroupDiagram.jsx → **AngleDiagram.jsx** (renamed/rebuilt for this topic)
│   ├── utils/
│   │   ├── audio.js                    # ElevenLabs + HTML5 Audio (ported unchanged, §10)
│   │   ├── narration.js                # Per-phase narration scripts (new content, same pattern)
│   │   ├── audioMap.js                 # AUTO-GENERATED text → .mp3 path map
│   │   ├── **geometry.js**             # Angle math, triangulation, turtle-walk (§5)
│   │   ├── **questionBank.js**         # 10 procedural generators (§6)
│   │   ├── shuffle.js                  # Fisher–Yates (ported unchanged)
│   │   └── badgeEngine.js              # Badge unlock condition logic
│   └── hooks/
│       └── useLocalStorage.js          # Session persistence (24 h resume)
├── scripts/
│   ├── generate_audio.js               # Offline ElevenLabs pre-generation (ported, new phrase list)
│   └── clean_audio.js                  # Remove orphaned .mp3 files (ported unchanged)
├── api/
│   └── elevenlabs.js                   # Serverless proxy (ported unchanged, §10)
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

---

## 4. Application State Architecture

The reference's **actual** `App.jsx` uses simple `useState`, not the `useReducer` its own TRD proposed. This TRD follows what was actually built, since it is proven to work in production.

```jsx
// App.jsx — root state machine (pattern identical to reference)
import { useState, useCallback, useEffect } from 'react';
import { stopNarration } from './utils/audio';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/WonderPhase';
import StoryPhase from './components/StoryPhase';
import SimulatePhase from './components/SimulatePhase';
import PlayPhase from './components/PlayPhase';
import ReflectPhase from './components/ReflectPhase';

const PHASES = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];
const JOURNEY_ITEMS = [
  { icon: '🔍', label: 'Wonder' },
  { icon: '📖', label: 'Story' },
  { icon: '🧭', label: 'Simulate' },
  { icon: '🎮', label: 'Play' },
  { icon: '📓', label: 'Reflect' },
];

export default function App() {
  const [phase, setPhase] = useState('intro');
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [playStats, setPlayStats] = useState(null);
  const [simStationsDone, setSimStationsDone] = useState([false, false, false, false]); // 4, not 3

  const toggleAudio = useCallback(() => {
    setAudioEnabled(prev => { if (prev) stopNarration(); return !prev; });
  }, []);

  useEffect(() => () => stopNarration(), []);

  // ...render logic identical in shape to the reference App.jsx,
  // swapping in the 4-station SimulatePhase and passing simStationsDone through.
}
```

**Per-phase local state** (each phase owns its own `useState`, exactly as the reference's `StoryPhase.jsx`, `SimulatePhase.jsx`, and `PlayPhase.jsx` do) — no global reducer, no external state library. This keeps the app small (bundle-size target in §13) and matches a pattern already proven at production scale.

---

## 5. Geometry Engine (Angle Math)

This is the technical core that does not exist in the reference product at all — it is what makes the four Simulate stations (PRD §8) actually work. All functions live in `src/utils/geometry.js`.

### 5.1 Angle at a Vertex from Three Points
Given three points `A`, `B`, `C`, the interior angle **at `B`** (the angle `∠ABC`) is found via the dot product of vectors `BA` and `BC`:

```js
export function angleAtVertex(A, B, C) {
  const v1 = { x: A.x - B.x, y: A.y - B.y };
  const v2 = { x: C.x - B.x, y: C.y - B.y };
  const dot = v1.x * v2.x + v1.y * v2.y;
  const mag1 = Math.hypot(v1.x, v1.y);
  const mag2 = Math.hypot(v2.x, v2.y);
  if (mag1 === 0 || mag2 === 0) return 0;
  const cosTheta = dot / (mag1 * mag2);
  const clamped = Math.min(1, Math.max(-1, cosTheta)); // guard float error
  return Math.acos(clamped) * (180 / Math.PI); // always 0°–180°
}
```

Used by **Triangle Workshop** and **Exterior Angle Detective** on every drag frame to recompute all three (or extended) angles live.

### 5.2 Degenerate-Triangle Guard (Station 1 & 2 drag clamp)
A vertex must never be dragged so close to the line through the other two that an angle collapses to ≈0° or ≈180° (which would show a meaningless or infinite-looking angle):

```js
export function clampVertexDrag(dragPoint, otherA, otherB, minAngleDeg = 5) {
  // If the resulting angle at dragPoint would be < minAngleDeg or > (180 - minAngleDeg),
  // project dragPoint back toward the triangle's centroid until it's within bounds.
  // (Full implementation: iterative projection, capped at 3 correction passes per frame.)
}
```

### 5.3 Exterior Angle Construction
Extending side `AB` beyond `B`: the exterior angle at `B` is `180° − angleAtVertex(A, B, C)`. The two **remote interior angles** for the Exterior Angle Theorem display are simply the interior angles at the *other two* vertices:

```js
export function exteriorAngleTheorem(triangle) {
  const [A, B, C] = triangle; // extend the side through B
  const angleA = angleAtVertex(C, A, B);
  const angleC = angleAtVertex(A, C, B);
  const angleB = angleAtVertex(A, B, C);
  return {
    exteriorAtB: 180 - angleB,
    remoteSum: angleA + angleC,       // always equal to exteriorAtB
    adjacentInteriorAtB: angleB,      // always supplementary to exteriorAtB
  };
}
```

### 5.4 Polygon Triangulation (fan from vertex 0)
Powers the **Polygon Builder**'s "Triangulate!" animation and proves `(n−2)×180°` visually, one triangle at a time:

```js
export function triangulateFan(vertices) {
  // vertices: ordered array of {x, y}, length n, simple convex polygon
  const triangles = [];
  for (let i = 1; i < vertices.length - 1; i++) {
    triangles.push([vertices[0], vertices[i], vertices[i + 1]]);
  }
  return triangles; // always exactly n - 2 triangles
}

export function interiorAngleSum(n) { return (n - 2) * 180; }
export function eachInteriorAngleRegular(n) { return ((n - 2) * 180) / n; }
export function eachExteriorAngleRegular(n) { return 360 / n; }
```

### 5.5 "Turtle Walk" Exterior-Angle Simulation
Powers the **Full-Turn Challenge**. Walking each edge in order and turning by the *exterior* angle at each vertex, the total turning always sums to 360° for any simple convex polygon traversed consistently (clockwise or counter-clockwise):

```js
export function exteriorTurnsWalk(vertices) {
  const n = vertices.length;
  const turns = [];
  for (let i = 0; i < n; i++) {
    const prev = vertices[(i - 1 + n) % n];
    const curr = vertices[i];
    const next = vertices[(i + 1) % n];
    const headingIn  = Math.atan2(curr.y - prev.y, curr.x - prev.x);
    const headingOut = Math.atan2(next.y - curr.y, next.x - curr.x);
    let turn = (headingOut - headingIn) * (180 / Math.PI);
    turn = ((turn + 180) % 360 + 360) % 360 - 180; // normalise to [-180°, 180°]
    turns.push(Math.abs(turn));
  }
  return turns; // sum ≈ 360 (floating-point tolerance ±0.5° for the on-screen readout)
}
```

The rover's rotation animation duration per vertex is proportional to `turns[i]`, so sharper corners visibly take a bigger turn — reinforcing the concept, not just the number.

### 5.6 Convexity Guard for Free-Drag Polygons (Station 3 & 4 irregular mode)
When a student drags a vertex of an irregular polygon, the shape must stay **simple and convex** (no self-intersection, no "cave-ins") so `interiorAngleSum(n)` remains visually and mathematically meaningful at the grade-7 level (PRD §15 explicitly excludes concave-polygon reasoning from v1):

```js
export function isConvex(vertices) {
  const n = vertices.length;
  let sign = 0;
  for (let i = 0; i < n; i++) {
    const a = vertices[i], b = vertices[(i + 1) % n], c = vertices[(i + 2) % n];
    const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);
    if (cross !== 0) {
      const s = Math.sign(cross);
      if (sign === 0) sign = s;
      else if (s !== sign) return false; // sign change ⇒ concave or self-intersecting
    }
  }
  return true;
}
```

On drag: compute the candidate new vertex position, run `isConvex()` against the full vertex set; if it fails, the drag is clamped to the last valid position for that frame (no error shown to the student — the shape simply "resists" folding past that point, a soft physical-feeling constraint rather than a jarring rejection).

---

## 6. Question Data Model & Randomisation Engine

### 6.1 Question Schema

```ts
interface AngleQuestion {
  id: string;                 // e.g. "Q4_0073"
  type: QuestionType;         // one of 10 enum values (§6.2)
  world: number;               // 0–9
  difficulty: 1 | 2 | 3;      // 1 = easy, 2 = medium, 3 = hard

  shapeType: 'triangle' | 'polygon';
  sides?: number;               // n, for polygon-type questions
  angles: number[];             // the generated angle value(s) used
  missingIndex: number;         // which angle/value is unknown

  algebraic?: { terms: string[]; variable: string }; // Q2 only, e.g. terms=["x","2x","3x"]

  questionText: string;         // exact narrated text (1:1 audio parity, TRD §10)
  visual: 'triangleDiagram' | 'polygonDiagram' | 'exteriorDiagram' | 'trueFalseCard' | 'none';
  characterName?: string;       // drawn from the global roster (PRD §5)
  context?: string;             // real-world context tag, Q10 only

  options?: (number | string)[]; // MCQ options, always includes correctAnswer
  correctAnswer: number | string;

  hint1: string;
  hint2: string;
  explanation: string;          // includes a misconception correction for Q6
}

type QuestionType =
  | 'triangle_sum'          // Q1
  | 'triangle_sum_algebra'  // Q2
  | 'triangle_classify'     // Q3
  | 'ext_angle_forward'     // Q4
  | 'ext_angle_reverse'     // Q5
  | 'misconception_tf'      // Q6
  | 'polygon_sum'           // Q7
  | 'regular_each_angle'    // Q8
  | 'polygon_ext_sum'       // Q9
  | 'word_problem';         // Q10
```

### 6.2 Randomisation Requirement (explicit, non-negotiable)
> Every question is generated by a **parametric function**, not selected from a static pre-written list. Calling a generator twice must be exceedingly unlikely to produce the same `angles`/`sides` combination. This is what "every question should be random" means at the implementation level — matching exactly how the reference's own `questionBank.js` (`genQ1`, `genQ2`, …) already works under the hood, extended to this topic.

### 6.3 Sample Generators

```js
// utils/questionBank.js
import { shuffleArray } from './shuffle';

const NAMES = ['John','Sarah','Mike','Sofia','Diego','Yuki','Aisha','Priya','Lucas','Noah','Emma','Kwame'];
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

// ── Q1: Triangle Angle Sum — direct ─────────────────────────
function genQ1(id, diff) {
  const step = diff === 1 ? 5 : 1;
  let a = randInt(2, 34) * step;         // keeps a in a sane 10–170ish band
  let b = randInt(2, Math.floor((170 - a) / step)) * step;
  const c = 180 - a - b;                  // guaranteed valid, whole-number, >0
  return {
    id, type: 'triangle_sum', difficulty: diff, shapeType: 'triangle',
    angles: [a, b, c], missingIndex: 2,
    questionText: `Two angles of a triangle are ${a}° and ${b}°. What is the third angle?`,
    visual: 'triangleDiagram',
    hint1: 'Every triangle\'s three angles always add up to 180°.',
    hint2: `${a}° + ${b}° = ${a + b}°. Now subtract that from 180°.`,
    explanation: `${a}° + ${b}° + ${c}° = 180°, so the third angle is ${c}°.`,
    options: generateAngleDistractors(c),
    correctAnswer: c,
  };
}

// ── Q4: Exterior Angle Theorem — forward ────────────────────
function genQ4(id, diff) {
  const step = diff === 1 ? 5 : 1;
  const remote1 = randInt(4, 34) * step;
  const remote2 = randInt(4, Math.floor((170 - remote1) / step)) * step;
  const exterior = remote1 + remote2;      // always < 180 by construction
  return {
    id, type: 'ext_angle_forward', difficulty: diff, shapeType: 'triangle',
    angles: [remote1, remote2, exterior], missingIndex: 2,
    questionText: `The two remote interior angles of a triangle are ${remote1}° and ${remote2}°. Find the exterior angle.`,
    visual: 'exteriorDiagram',
    hint1: 'The exterior angle equals the sum of the two angles furthest away from it.',
    hint2: `Add ${remote1}° + ${remote2}°.`,
    explanation: `By the Exterior Angle Theorem: ${remote1}° + ${remote2}° = ${exterior}°.`,
    options: generateAngleDistractors(exterior),
    correctAnswer: exterior,
  };
}

// ── Q7: Polygon Interior Angle Sum — forward OR reverse ─────
function genQ7(id, diff) {
  const n = diff === 1 ? randInt(3, 6) : diff === 2 ? randInt(5, 9) : randInt(7, 12);
  const sum = (n - 2) * 180;               // built forward from a valid whole n (generation-integrity rule)
  const reverse = diff > 1 && Math.random() < 0.5;
  return reverse
    ? { id, type: 'polygon_sum', difficulty: diff, shapeType: 'polygon', sides: n, angles: [sum], missingIndex: -1,
        questionText: `The interior angles of a regular polygon add up to ${sum}°. How many sides does it have?`,
        visual: 'polygonDiagram',
        hint1: 'Use the formula (n − 2) × 180° = sum, and solve for n.',
        hint2: `Divide ${sum}° by 180°, then add 2.`,
        explanation: `${sum}° ÷ 180° = ${sum / 180}, so n = ${sum / 180 + 2}.`,
        options: generateSideCountDistractors(n), correctAnswer: n }
    : { id, type: 'polygon_sum', difficulty: diff, shapeType: 'polygon', sides: n, angles: [sum], missingIndex: 0,
        questionText: `Find the sum of the interior angles of a polygon with ${n} sides.`,
        visual: 'polygonDiagram',
        hint1: 'Use the formula (n − 2) × 180°.',
        hint2: `n = ${n}, so compute (${n} − 2) × 180°.`,
        explanation: `(${n} − 2) × 180° = ${sum}°.`,
        options: generateAngleDistractors(sum, 0, 1800), correctAnswer: sum };
}
```

The remaining six generators (`genQ2` algebraic, `genQ3` classification, `genQ5` reverse exterior-angle, `genQ6` true/false misconception, `genQ8` regular each-angle, `genQ9` polygon exterior sum, `genQ10` word problem) follow the identical pattern: **pick valid whole-number inputs first, derive the answer, then write the question around it** — never the reverse. `genQ6` specifically draws half its items from the two documented misconceptions (PRD §4 LO10: "exterior = whole reflex angle," and the two-exterior-angles-per-vertex confusion) so the practice engine actively tests for them, not just for formula recall.

### 6.4 Distractor Generation
```js
export function generateAngleDistractors(correct, min = 0, max = 180, count = 3) {
  const distractors = new Set();
  const offsets = shuffleArray([-10, -5, 5, 10, 15, -15]);
  for (const off of offsets) {
    const d = correct + off;
    if (d >= min && d <= max && d !== correct && distractors.size < count) distractors.add(d);
  }
  while (distractors.size < count) distractors.add(correct + distractors.size + 1);
  return shuffleArray([correct, ...distractors]);
}
```
Distractors are always plausible near-misses (e.g., "forgot to subtract from 180°," "added instead of subtracting") rather than random noise — this is what makes wrong answers diagnostically useful, matching the reference's `generateDistractors` philosophy.

### 6.5 Session Assembly
```js
export function generateSessionQuestions() {
  const generators = [genQ1, genQ2, genQ3, genQ4, genQ5, genQ6, genQ7, genQ8, genQ9, genQ10];
  const distributionByType = { /* easy/medium/hard counts per type, from PRD §9.3 */ };
  const bank = [];
  generators.forEach((gen, typeIdx) => {
    const dist = distributionByType[typeIdx];
    Object.entries(dist).forEach(([diff, count]) => {
      for (let i = 0; i < count; i++) bank.push(gen(`Q${typeIdx + 1}_${bank.length}`, Number(diff)));
    });
  });
  return shuffleArray(bank).map((q, i) => ({ ...q, world: Math.floor(i / 10) }));
}
```
Called fresh at the start of **every** Play-phase session — guaranteeing no two sessions, and no two replays of the same world, ever present the same 100 questions in the same order with the same numbers.

---

## 7. Simulation Components — Detailed Spec

All four stations share `DraggableVertexCanvas.jsx`, a generic SVG component that takes a vertex array and emits `onVertexDrag(index, newPoint)` events; each station supplies its own overlay (angle arcs, labels, buttons) on top of it.

| Component | Core props | Key local state | Uses from `geometry.js` |
|---|---|---|---|
| `TriangleWorkshop.jsx` | `audioEnabled`, `onNext` | `vertices` (3 points), `round` (0–2) | `angleAtVertex`, `clampVertexDrag` |
| `ExteriorAngleDetective.jsx` | `audioEnabled`, `onNext` | `vertices`, `extendedVertexIdx`, `showReflexToggle` | `angleAtVertex`, `exteriorAngleTheorem` |
| `PolygonBuilder.jsx` | `audioEnabled`, `onNext` | `sides` (3–12), `mode` ('regular'\|'irregular'), `triangulateStep` | `triangulateFan`, `interiorAngleSum`, `eachInteriorAngleRegular`, `isConvex` |
| `FullTurnChallenge.jsx` | `audioEnabled`, `onComplete` | `sides`, `walking` (bool), `dialValue` | `exteriorTurnsWalk`, `eachExteriorAngleRegular` |

### 7.1 Drag/Touch Handling (shared pattern, all 4 stations)
```jsx
function VertexHandle({ point, onDrag, radius = 22 }) {
  // radius=22 gives a ~44px hit-area at 1x scale, meeting the 44×44px accessibility minimum (PRD §12.4)
  const handlePointerMove = (e) => {
    const svgPoint = toSvgCoords(e); // converts client coords → SVG viewBox coords
    onDrag(svgPoint);
  };
  return (
    <circle
      cx={point.x} cy={point.y} r={radius}
      className="vertex-handle"
      onPointerDown={(e) => e.target.setPointerCapture(e.pointerId)}
      onPointerMove={(e) => e.buttons === 1 && handlePointerMove(e)}
      tabIndex={0}
      onKeyDown={(e) => handleArrowKeyNudge(e, point, onDrag)} // keyboard fallback, PRD §12.4
    />
  );
}
```
Pointer Events (not separate mouse/touch handlers) are used throughout, so the same code path serves mouse, touch, and pen input without branching.

### 7.2 Tap-Fallback Mode (accessibility, PRD §12.4)
Every station also supports: tap a vertex to "pick it up" (highlighted state), then tap anywhere else on the canvas to "place it" there. This is the same two-tap pattern the reference product uses for its Station A accessibility fallback, applied here to continuous vertex positions rather than discrete drop-zones.

### 7.3 Animation Notes
- **Triangle Workshop "tear and rearrange" proof:** implemented as three angle-arc SVG groups animating along a `<path>` from their vertex position to three adjacent positions on a horizontal line, via CSS `@keyframes` transform interpolation (no animation library).
- **Exterior Angle Detective "unfold":** the two remote-angle arc `<path>` elements animate a `stroke-dashoffset` + `transform: rotate()` combination to visually "flow" into the exterior angle position.
- **Polygon Builder triangulation:** diagonals are drawn one at a time via sequential `setTimeout` reveals (150ms apart), each accompanied by a "+180°" floating label reusing the reference's existing `xp-popup` float-up CSS animation, re-themed.
- **Full-Turn Challenge walk:** the rover's SVG `<g>` transform (`translate` + `rotate`) is animated per-edge with `requestAnimationFrame`, with rotation duration scaled to that vertex's turn angle (§5.5) so sharper turns are visibly sharper.

---

## 8. Practice / Play Engine Implementation

Reuses the reference's **proven** `PlayPhase.jsx` structure (world map → question runner → world-complete → final-complete) unchanged in shape, swapping in the new `WORLDS` array (PRD §9.4) and the new question generators (§6):

```js
const WORLDS = [
  { id: 0, name: 'Giza Triangle Camp', icon: '🔺', color: '#f4a261' },
  { id: 1, name: 'Paris Truss Tower', icon: '🗼', color: '#8ecae6' },
  { id: 2, name: 'Tokyo Kite District', icon: '🪁', color: '#e63946' },
  { id: 3, name: 'Sydney Sail Bay', icon: '⛵', color: '#2a9d8f' },
  { id: 4, name: 'Swiss Switchback Trail', icon: '🥾', color: '#457b9d' },
  { id: 5, name: 'Washington Pentagon Plaza', icon: '🏛️', color: '#e9c46a' },
  { id: 6, name: 'Marrakech Mosaic Souk', icon: '🕌', color: '#d62828' },
  { id: 7, name: 'Rio Carnival Circuit', icon: '🎉', color: '#ff6f59' },
  { id: 8, name: 'Mumbai Market Grid', icon: '🛺', color: '#ffb703' },
  { id: 9, name: 'Vertex Summit', icon: '🏔️', color: '#9d4edd' },
];

function calcStars(correct, total) {
  const pct = correct / total;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
} // identical thresholds to the reference

function calcXP(attempt, streak) {
  const base = attempt === 1 ? 10 : 5;
  return base + (streak >= 5 ? 5 : 0);
} // identical formula to the reference
```

`QuestionRenderer.jsx` dispatches on `question.type` to one of 10 lightweight presentational components (`TriangleSumQ.jsx`, `ExteriorAngleQ.jsx`, `MisconceptionTFQ.jsx`, …), each rendering the question's `visual` field via `AngleDiagram.jsx` (an SVG component analogous to the reference's `EqualGroupDiagram.jsx`, redrawn for triangles/polygons/exterior-angle diagrams instead of grouped-dot circles).

---

## 9. Gamification Implementation

```js
// utils/badgeEngine.js
export function checkBadgeUnlocks(state) {
  const unlocked = [];
  if (state.phaseComplete.wonder && state.phaseComplete.story) unlocked.push('vertex_recruit');
  if (state.simStationsDone[0]) unlocked.push('angle_sum_master');
  if (state.simStationsDone[1]) unlocked.push('exterior_detective');
  if (state.simStationsDone[2]) unlocked.push('polygon_architect');
  if (state.simStationsDone[3]) unlocked.push('full_circle');
  if (Object.keys(state.worldResults).length === 10) unlocked.push('globe_trotter');
  if (Object.values(state.worldResults).some(r => r.score === r.total)) unlocked.push('perfect_vertex');
  if (state.maxStreak >= 10) unlocked.push('angle_streak');
  if (state.correctByType['triangle_sum_algebra'] >= 5) unlocked.push('algebra_angler');
  if (state.correctByType['misconception_tf'] >= 5) unlocked.push('error_spotter');
  if (Object.values(state.phaseComplete).every(Boolean)) unlocked.push('world_champion_explorer');
  return unlocked.filter(id => !state.badges.includes(id));
}
```
Hearts (3 per world), streak reset-on-miss, and the 3-attempt hint ladder (hint1 → hint2 → full explanation, no score penalty) all reuse the reference's exact mechanics and thresholds — see PRD §10 for the player-facing spec.

---

## 10. Audio & Narration System

Ported from the reference's `src/utils/audio.js` and `api/elevenlabs.js` **unchanged in architecture** — only the narration *content* (`narration.js`) is new. No separate audio sample was attached to this conversation, so this section specifies exactly what the reference implements, which is the most reliable available source (PRD §11).

### 10.1 Voice & Model
| Setting | Value |
|---|---|
| Provider | ElevenLabs only, no Web Speech API fallback |
| Voice ID | Same Voice ID used in the reference's `ELEVENLABS_VOICE_ID` constant |
| Model | `eleven_multilingual_v2` |
| API key | Server-side only, via `VITE_ELEVENLABS_API_KEY`, never exposed to the client |

### 10.2 Serverless Proxy (ported unchanged)
```js
// api/elevenlabs.js
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const apiKey = process.env.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'API key not configured' });
  const { text, voiceId, voiceSettings } = req.body;
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'xi-api-key': apiKey },
    body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', voice_settings: voiceSettings }),
  });
  if (!response.ok) return res.status(response.status).json({ error: await response.text() });
  const buffer = await response.arrayBuffer();
  res.setHeader('Content-Type', 'audio/mpeg');
  res.send(Buffer.from(buffer));
}
```

### 10.3 Style Presets (ported unchanged — same 7 presets, same settings)
| Style | stability | similarity_boost | style | Use case |
|---|---|---|---|---|
| statement | 0.20 | 0.55 | 0.50 | Story narration, instructions (default) |
| instruction | 0.20 | 0.55 | 0.50 | Simulation station prompts |
| question | 0.20 | 0.55 | 0.55 | Wonder hook, practice question read-aloud |
| encouragement | 0.16 | 0.50 | 0.65 | Correct-answer feedback |
| emphasis | 0.16 | 0.50 | 0.60 | Key vocabulary / theorem statements |
| thinking | 0.24 | 0.60 | 0.35 | Proto's thinking moments |
| celebration | 0.12 | 0.45 | 0.75 | Badge unlock, world complete |

### 10.4 Sound Effects (Web Audio oscillator tones, ported unchanged)
```js
export const sounds = {
  correct: () => { playTone(523, 150); setTimeout(() => playTone(659, 150), 150); setTimeout(() => playTone(784, 200), 300); },
  wrong:   () => playTone(220, 300),
  badge:   () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playTone(f, 200), i * 150)),
  click:   () => playTone(440, 80),
  streak:  () => { playTone(880, 100); setTimeout(() => playTone(1100, 150), 100); },
};
```

### 10.5 Text/Audio Parity Rule (ported unchanged)
Every on-screen string that is narrated must exactly match its entry in `narration.js` — same words, same punctuation. Any UI copy change requires updating both `generate_audio.js`'s phrase list and `narration.js` together, and re-running the pre-generation script.

### 10.6 Tone Adaptation for Grade 7 (content-only change, PRD §11)
`narration.js` scripts are written in a sharper, more specific register than the Grade 1 reference's scripts (e.g., *"That's the Exterior Angle Theorem in action"* rather than *"You are a superstar!"*), and pacing constants (`rate` values in the local speech-style map) are set slightly faster than the reference's Grade-1 defaults. This is a copy-writing change only; the technical pipeline is identical.

---

## 11. Design System / CSS Tokens

Extracted directly from the reference's production `index.css`, reproduced verbatim, plus the one flagged addition (§11.2).

### 11.1 Ported Tokens (unchanged)
```css
:root {
  --bg-dark: #0a0a2e;
  --bg-card: rgba(30, 30, 100, 0.7);
  --bg-card-solid: #1a1a5e;
  --purple-deep: #2d1b69;
  --purple-mid: #4a2c8a;
  --purple-light: #7c5cbf;
  --blue-deep: #1a237e;
  --blue-mid: #283593;
  --blue-bright: #3f51b5;
  --gold: #ffc107;
  --gold-light: #ffd54f;
  --gold-dark: #f9a825;
  --green: #4caf50;
  --green-light: #81c784;
  --red: #ef5350;
  --red-light: #ef9a9a;
  --coral: #ff7043;
  --white: #ffffff;
  --text-primary: #ffffff;
  --text-secondary: rgba(255,255,255,0.7);
  --text-muted: rgba(255,255,255,0.4);
  --font-display: 'Fredoka', sans-serif;
  --font-body: 'Nunito', sans-serif;
  --radius-sm: 8px; --radius-md: 16px; --radius-lg: 24px; --radius-xl: 32px; --radius-full: 9999px;
  --shadow-glow: 0 0 30px rgba(124, 92, 191, 0.3);
  --shadow-card: 0 8px 32px rgba(0,0,0,0.3);
  --shadow-button: 0 4px 15px rgba(0,0,0,0.3);
  --transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
html, body, #root {
  width: 100%; height: 100%; overflow: hidden;
  font-family: var(--font-body); color: var(--text-primary);
  background: linear-gradient(135deg, var(--bg-dark) 0%, var(--purple-deep) 40%, #1a0a3e 70%, #0d1b3e 100%);
}
```
Every button (`.btn`, `.btn-primary`, `.btn-outline`, …), card (`.glass-card`, `.question-card`), progress element (`.progress-dots`, `.progress-bar-*`), and feedback overlay (`.feedback-overlay`, `.xp-popup`, `.score-circle`) class from the reference's `index.css` is reused **verbatim, unrenamed**, so every non-geometry screen (Intro, Wonder, Story, Play, Reflect) is pixel-for-pixel consistent with the reference's visual language.

### 11.2 One Addition: Angle-Diagram Accent (flagged, PRD §12.2)
```css
:root {
  --teal: #26c6da;       /* NEW — used only for angle-arc colour-coding in Simulate */
  --teal-light: #80deea; /* NEW — secondary/remote-angle arcs */
}
/* Usage is scoped: e.g. .angle-arc--remote { stroke: var(--teal); }
   .angle-arc--exterior { stroke: var(--coral); }  ← reused existing token
   .angle-arc--interior { stroke: var(--gold); }   ← reused existing token             */
```
Only the *remote-interior-angle* arc needs a genuinely new colour (interior and exterior angles already map cleanly onto the existing gold/coral tokens). Everything else in the visual system is unchanged.

### 11.3 New Component Classes (topic-specific, follow existing naming conventions)
`.vertex-handle`, `.angle-arc`, `.angle-label`, `.turn-dial`, `.rover-icon`, `.triangulate-btn`, `.world-map` (reused), `.world-card` (reused) — all styled using only the token set above, matching the reference's existing class-naming and BEM-lite conventions (`.block__element--modifier` where needed).

---

## 12. Data Persistence

```js
// localStorage schema — session resume, 24h expiry (matches reference's useLocalStorage pattern)
{
  "vertexVoyage_session": {
    "sessionId": "uuid",
    "savedAt": "ISO-8601 timestamp",
    "phase": "play",
    "audioEnabled": true,
    "simStationsDone": [true, true, true, false],
    "worldResults": { "0": { "score": 9, "total": 10, "stars": 3 }, "...": "..." },
    "totalXP": 240,
    "maxStreak": 12,
    "badges": ["vertex_recruit", "angle_sum_master", "..."]
  }
}
```
No account/login (PRD §15, out of scope for v1) — session is device-and-browser-local, expiring after 24 hours, exactly matching the reference's persistence model.

---

## 13. Performance Requirements

| Metric | Target |
|---|---|
| Initial load time | < 2 seconds (Vite production build) |
| Time to first meaningful paint | < 1 second |
| SVG/drag animation frame rate | 60 fps, including during active vertex dragging |
| Memory usage | < 70 MB (slightly above reference's 60 MB budget to allow for the geometry engine) |
| Bundle size (gzipped) | < 650 KB |
| Lighthouse Performance score | ≥ 90 |
| Lighthouse Accessibility score | ≥ 90 |
| ElevenLabs pre-generated audio TTFB | 0 ms (static assets) |
| ElevenLabs dynamic audio TTFB | < 2 seconds |
| Vertex-drag input-to-redraw latency | < 16 ms (one frame) to feel physically responsive |

---

## 14. Accessibility Requirements

- All tap targets, including vertex-drag handles, ≥ 44×44px effective hit area.
- WCAG AA colour contrast on all text.
- Full keyboard navigation: Tab between vertices, Arrow keys to nudge a selected vertex by 1° increments (a genuine keyboard-operable alternative to dragging, not just a focus ring).
- Two-tap fallback for every drag interaction (§7.2).
- No colour-only signalling: every angle arc carries a text label and numeric degree value alongside its colour.
- Narration can be muted at any time without losing any information available only via audio (all narrated content is also shown as on-screen text, per the parity rule in §10.5).

---

## 15. Browser & Device Support

| Environment | Support Level |
|---|---|
| Chrome 110+ (desktop) | Full |
| Safari 15+ (iPad) | Full — primary classroom device |
| Firefox 110+ | Full |
| Edge 110+ | Full |
| Android Chrome | Full |
| iOS Safari 15+ | Full |
| IE 11 | Not supported |

Primary test device: iPad (768px, touch, classroom context) — vertex dragging is tested with a finger, not just a mouse cursor, before sign-off.

---

## 16. Deployment Pipeline & Embedding

| Step | Action |
|---|---|
| 1 | `npm install` |
| 2 | `node scripts/generate_audio.js` — pre-generate all fixed-phrase `.mp3` files |
| 3 | `npm run build` — Vite production bundle |
| 4 | Deploy `dist/` to Vercel (preview URL) |
| 5 | QA pass on preview URL against §17's checklist |
| 6 | Embed into WordPress at the Grade 7 course page (Option A: CDN script bundle; Option B: iframe — same two options the reference documents) |
| 7 | Final QA at `https://intelliasg.com/courses/grade-7-math/lessons/interior-exterior-angles/` |
| 8 | Set lesson status to Live in the LMS |
| 9 | Confirm `VITE_ELEVENLABS_API_KEY` is set in the production environment |

**iframe embed reference** (same pattern the reference documents for its own lesson):
```html
<iframe
  src="https://lessons.intelliasg.com/grade7/interior-exterior-angles"
  width="100%" height="820px" frameborder="0"
  allow="autoplay"
  style="border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);">
</iframe>
```

---

## 17. QA Checklist

| Category | Test Case | Status |
|---|---|---|
| Geometry | `angleAtVertex` returns correct value for known triangles (30-60-90, equilateral) | TBD |
| Geometry | Dragging any vertex of Triangle Workshop keeps the sum at exactly 180° (±0.5° float tolerance) | TBD |
| Geometry | Degenerate-triangle guard prevents any angle from reaching 0° or 180° | TBD |
| Geometry | `triangulateFan` always produces exactly n−2 triangles for n = 3–12 | TBD |
| Geometry | `exteriorTurnsWalk` sums to 360° (±0.5°) for regular AND hand-dragged irregular convex polygons | TBD |
| Geometry | `isConvex` correctly blocks a drag that would create a self-intersecting polygon | TBD |
| Questions | All 10 generators produce whole-number correct answers 100% of the time | TBD |
| Questions | Reverse-direction questions (find n, find remote angle) always resolve to a valid whole number | TBD |
| Questions | No duplicate MCQ options in any generated question | TBD |
| Questions | Two consecutive `generateSessionQuestions()` calls never produce an identical 100-question set | TBD |
| Simulations | All 4 stations: drag (mouse), drag (touch), and two-tap fallback all functional | TBD |
| Simulations | Keyboard arrow-key vertex nudge works on all 4 stations | TBD |
| Phases | All 6 phases navigate end-to-end without error | TBD |
| Phases | Play is gated until all 4 Simulate stations are marked done | TBD |
| Gamification | XP, streak, hearts, and star formulas match §9 exactly | TBD |
| Gamification | All 11 badges unlock at exactly their specified condition, no earlier | TBD |
| Persistence | Session resumes correctly after reload within 24h; expires after 24h | TBD |
| Responsive | Layout and drag interactions correct at 375px, 768px, and 1280px+ | TBD |
| Accessibility | Lighthouse Accessibility ≥ 90; manual screen-reader pass on all non-canvas UI | TBD |
| Audio | Narration text matches on-screen text exactly (parity rule) for every phase | TBD |
| Audio | Silent, non-crashing skip when `VITE_ELEVENLABS_API_KEY` is absent | TBD |
| Curriculum | Every LO in PRD §4 is demonstrably covered by at least one Story panel, Simulate station, or Play question type | TBD |
| Visual | Side-by-side screenshot diff against `equal-tau.vercel.app` confirms token-for-token match on shared components (buttons, cards, HUD, progress dots) | TBD |

---

## 18. Appendix — Key Code Reference

Full function bodies for `clampVertexDrag`, all ten `genQ*` generators, `narration.js`'s complete script set, and the four simulation components' full JSX are implementation deliverables for the engineering build phase — this document specifies their exact signatures, invariants, and pedagogical intent so that build phase can proceed directly from §5–§10 without further design discovery.

| Reference source | What was verified from it |
|---|---|
| `github.com/dsamyak/equal` → `package.json` | Exact dependency list (§2) |
| `github.com/dsamyak/equal` → `src/index.css` | Exact design tokens (§11.1) |
| `github.com/dsamyak/equal` → `src/App.jsx` | Actual (not proposed) state pattern (§4) |
| `github.com/dsamyak/equal` → `src/components/SimulatePhase.jsx`, `PlayPhase.jsx`, `StoryPhase.jsx` | Actual component/interaction patterns generalised in §7–§8 |
| `github.com/dsamyak/equal` → `src/utils/audio.js`, `api/elevenlabs.js` | Exact audio pipeline (§10) |
| `github.com/dsamyak/equal` → `src/utils/questionBank.js` | Confirmed procedural (not static-list) generation pattern (§6) |

---

*Document Version 1.0 | September 2026 | Intellia SG — Grade 7 Math | Reference UI: https://equal-tau.vercel.app/ | Reference Repo: https://github.com/dsamyak/equal | Companion document: `Vertex-Voyage_Grade7-Angles_PRD.md`*
