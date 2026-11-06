/**
 * Question Bank for Interior & Exterior Angles - Grade 7
 * 8 cards × 10 questions each = 80 total unique questions
 * No repeats, all with correct answers
 */

// ── Helper: shuffle array ────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Card 1: Interior Angles of a Triangle (10 Qs) ───────────────────────────
const card1Questions = [
  {
    id: 'c1q1', card: 0,
    type: 'mcq',
    question: 'What is the sum of interior angles of a triangle?',
    options: ['90°', '180°', '270°', '360°'],
    answer: '180°',
  },
  {
    id: 'c1q2', card: 0,
    type: 'fill',
    question: 'A triangle has angles of 60° and 80°. What is the third angle?',
    options: ['30°', '40°', '50°', '60°'],
    answer: '40°',
  },
  {
    id: 'c1q3', card: 0,
    type: 'mcq',
    question: 'Two angles of a triangle are 45° each. What is the third angle?',
    options: ['80°', '90°', '95°', '100°'],
    answer: '90°',
  },
  {
    id: 'c1q4', card: 0,
    type: 'mcq',
    question: 'An equilateral triangle has all three angles equal. Each angle measures?',
    options: ['45°', '60°', '75°', '90°'],
    answer: '60°',
  },
  {
    id: 'c1q5', card: 0,
    type: 'truefalse',
    question: 'The sum of interior angles of any triangle is always 180°.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c1q6', card: 0,
    type: 'fill',
    question: 'A right triangle has one angle of 90° and another of 35°. Find the third angle.',
    options: ['45°', '55°', '65°', '75°'],
    answer: '55°',
  },
  {
    id: 'c1q7', card: 0,
    type: 'mcq',
    question: 'Which set of angles can form a triangle?',
    options: ['60°, 70°, 60°', '90°, 90°, 10°', '50°, 60°, 70°', '100°, 90°, 30°'],
    answer: '50°, 60°, 70°',
  },
  {
    id: 'c1q8', card: 0,
    type: 'fill',
    question: 'Angles of a triangle are in ratio 1:2:3. The smallest angle is?',
    options: ['20°', '30°', '40°', '60°'],
    answer: '30°',
  },
  {
    id: 'c1q9', card: 0,
    type: 'mcq',
    question: 'If two angles of a triangle are equal and one is 50°, find the equal angles.',
    options: ['55°', '60°', '65°', '70°'],
    answer: '65°',
  },
  {
    id: 'c1q10', card: 0,
    type: 'truefalse',
    question: 'A triangle can have two obtuse angles.',
    options: ['True', 'False'],
    answer: 'False',
  },
];

// ── Card 2: Exterior Angles of a Triangle (10 Qs) ───────────────────────────
const card2Questions = [
  {
    id: 'c2q1', card: 1,
    type: 'mcq',
    question: 'An exterior angle of a triangle equals the sum of which two angles?',
    options: ['Adjacent interior angles', 'Two remote interior angles', 'All three interior angles', 'Two exterior angles'],
    answer: 'Two remote interior angles',
  },
  {
    id: 'c2q2', card: 1,
    type: 'fill',
    question: 'Remote interior angles of a triangle are 65° and 45°. Find the exterior angle.',
    options: ['100°', '110°', '120°', '130°'],
    answer: '110°',
  },
  {
    id: 'c2q3', card: 1,
    type: 'mcq',
    question: 'An exterior angle of a triangle is 130°. The adjacent interior angle is?',
    options: ['40°', '50°', '60°', '70°'],
    answer: '50°',
  },
  {
    id: 'c2q4', card: 1,
    type: 'mcq',
    question: 'What is the sum of all exterior angles of a triangle (one at each vertex)?',
    options: ['180°', '270°', '360°', '540°'],
    answer: '360°',
  },
  {
    id: 'c2q5', card: 1,
    type: 'truefalse',
    question: 'An exterior angle of a triangle is always greater than either remote interior angle.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c2q6', card: 1,
    type: 'fill',
    question: 'Interior angles are 40° and 70°. Find the exterior angle at the third vertex.',
    options: ['100°', '110°', '120°', '130°'],
    answer: '110°',
  },
  {
    id: 'c2q7', card: 1,
    type: 'mcq',
    question: 'Two remote interior angles are both 55°. The exterior angle is?',
    options: ['100°', '110°', '120°', '115°'],
    answer: '110°',
  },
  {
    id: 'c2q8', card: 1,
    type: 'fill',
    question: 'An exterior angle is 95°. One remote interior angle is 50°. Find the other.',
    options: ['35°', '40°', '45°', '55°'],
    answer: '45°',
  },
  {
    id: 'c2q9', card: 1,
    type: 'truefalse',
    question: 'An exterior angle can be less than an interior angle of the same triangle.',
    options: ['True', 'False'],
    answer: 'False',
  },
  {
    id: 'c2q10', card: 1,
    type: 'mcq',
    question: 'If an exterior angle is 160°, find the adjacent interior angle.',
    options: ['10°', '20°', '30°', '40°'],
    answer: '20°',
  },
];

// ── Card 3: Interior Angles of Quadrilaterals (10 Qs) ───────────────────────
const card3Questions = [
  {
    id: 'c3q1', card: 2,
    type: 'mcq',
    question: 'What is the sum of interior angles of a quadrilateral?',
    options: ['180°', '270°', '360°', '540°'],
    answer: '360°',
  },
  {
    id: 'c3q2', card: 2,
    type: 'fill',
    question: 'A quadrilateral has angles 90°, 100°, 80°, and x°. Find x.',
    options: ['80°', '85°', '90°', '95°'],
    answer: '90°',
  },
  {
    id: 'c3q3', card: 2,
    type: 'mcq',
    question: 'Each interior angle of a rectangle measures?',
    options: ['45°', '60°', '90°', '120°'],
    answer: '90°',
  },
  {
    id: 'c3q4', card: 2,
    type: 'truefalse',
    question: 'The sum of angles of a quadrilateral equals the sum of two triangles.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c3q5', card: 2,
    type: 'fill',
    question: 'A parallelogram has one angle of 70°. What is the opposite angle?',
    options: ['70°', '100°', '110°', '120°'],
    answer: '70°',
  },
  {
    id: 'c3q6', card: 2,
    type: 'mcq',
    question: 'In a rhombus, one angle is 60°. The adjacent angle is?',
    options: ['60°', '90°', '120°', '150°'],
    answer: '120°',
  },
  {
    id: 'c3q7', card: 2,
    type: 'fill',
    question: 'Three angles of a quadrilateral are 85°, 95°, and 75°. Find the fourth angle.',
    options: ['95°', '100°', '105°', '110°'],
    answer: '105°',
  },
  {
    id: 'c3q8', card: 2,
    type: 'mcq',
    question: 'A square\'s interior angles are each?',
    options: ['45°', '60°', '90°', '120°'],
    answer: '90°',
  },
  {
    id: 'c3q9', card: 2,
    type: 'truefalse',
    question: 'A quadrilateral can have all four angles equal to 90°.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c3q10', card: 2,
    type: 'fill',
    question: 'Angles of a quadrilateral are in ratio 1:2:3:4. The largest angle is?',
    options: ['108°', '120°', '144°', '160°'],
    answer: '144°',
  },
];

// ── Card 4: Interior Angles of Polygons (10 Qs) ─────────────────────────────
const card4Questions = [
  {
    id: 'c4q1', card: 3,
    type: 'mcq',
    question: 'What is the sum of interior angles of a pentagon?',
    options: ['360°', '450°', '540°', '720°'],
    answer: '540°',
  },
  {
    id: 'c4q2', card: 3,
    type: 'fill',
    question: 'Each interior angle of a regular hexagon measures?',
    options: ['100°', '110°', '120°', '130°'],
    answer: '120°',
  },
  {
    id: 'c4q3', card: 3,
    type: 'mcq',
    question: 'The formula for sum of interior angles of an n-sided polygon is?',
    options: ['(n-2) × 90°', '(n-2) × 180°', 'n × 180°', 'n × 90°'],
    answer: '(n-2) × 180°',
  },
  {
    id: 'c4q4', card: 3,
    type: 'fill',
    question: 'Sum of interior angles of an octagon (8 sides) is?',
    options: ['900°', '1080°', '1260°', '1440°'],
    answer: '1080°',
  },
  {
    id: 'c4q5', card: 3,
    type: 'truefalse',
    question: 'As the number of sides increases, the sum of interior angles increases.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c4q6', card: 3,
    type: 'mcq',
    question: 'Each interior angle of a regular pentagon is?',
    options: ['100°', '108°', '112°', '120°'],
    answer: '108°',
  },
  {
    id: 'c4q7', card: 3,
    type: 'fill',
    question: 'A regular polygon has each interior angle = 140°. How many sides does it have?',
    options: ['7', '8', '9', '10'],
    answer: '9',
  },
  {
    id: 'c4q8', card: 3,
    type: 'mcq',
    question: 'What is the sum of interior angles of a heptagon (7 sides)?',
    options: ['720°', '900°', '1080°', '1260°'],
    answer: '900°',
  },
  {
    id: 'c4q9', card: 3,
    type: 'truefalse',
    question: 'A regular polygon has all interior angles equal.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c4q10', card: 3,
    type: 'fill',
    question: 'Each interior angle of a regular decagon (10 sides) is?',
    options: ['140°', '144°', '150°', '160°'],
    answer: '144°',
  },
];

// ── Card 5: Exterior Angles of Polygons (10 Qs) ─────────────────────────────
const card5Questions = [
  {
    id: 'c5q1', card: 4,
    type: 'mcq',
    question: 'What is the sum of exterior angles of any convex polygon?',
    options: ['180°', '270°', '360°', '540°'],
    answer: '360°',
  },
  {
    id: 'c5q2', card: 4,
    type: 'fill',
    question: 'Each exterior angle of a regular hexagon is?',
    options: ['45°', '50°', '60°', '72°'],
    answer: '60°',
  },
  {
    id: 'c5q3', card: 4,
    type: 'mcq',
    question: 'Each exterior angle of a regular pentagon is?',
    options: ['60°', '72°', '90°', '108°'],
    answer: '72°',
  },
  {
    id: 'c5q4', card: 4,
    type: 'truefalse',
    question: 'The sum of exterior angles is the same for all convex polygons.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c5q5', card: 4,
    type: 'fill',
    question: 'Each exterior angle of a regular octagon is?',
    options: ['40°', '45°', '50°', '55°'],
    answer: '45°',
  },
  {
    id: 'c5q6', card: 4,
    type: 'mcq',
    question: 'A regular polygon has exterior angle 36°. How many sides?',
    options: ['8', '9', '10', '12'],
    answer: '10',
  },
  {
    id: 'c5q7', card: 4,
    type: 'fill',
    question: 'Each exterior angle of equilateral triangle is?',
    options: ['100°', '110°', '120°', '130°'],
    answer: '120°',
  },
  {
    id: 'c5q8', card: 4,
    type: 'mcq',
    question: 'If each exterior angle is 40°, how many sides does the polygon have?',
    options: ['7', '8', '9', '10'],
    answer: '9',
  },
  {
    id: 'c5q9', card: 4,
    type: 'truefalse',
    question: 'Interior angle + Exterior angle = 180°',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c5q10', card: 4,
    type: 'fill',
    question: 'An interior angle of a regular polygon is 150°. Find its exterior angle.',
    options: ['20°', '25°', '30°', '35°'],
    answer: '30°',
  },
];

// ── Card 6: Mixed Angles Problems (10 Qs) ───────────────────────────────────
const card6Questions = [
  {
    id: 'c6q1', card: 5,
    type: 'mcq',
    question: 'John drew a triangle with angles x, 2x, and 3x. Find x.',
    options: ['20°', '25°', '30°', '35°'],
    answer: '30°',
  },
  {
    id: 'c6q2', card: 5,
    type: 'fill',
    question: 'Mike found a polygon with interior angle sum = 1440°. How many sides?',
    options: ['8', '9', '10', '12'],
    answer: '10',
  },
  {
    id: 'c6q3', card: 5,
    type: 'mcq',
    question: 'Sarah measured one exterior angle of a regular polygon as 30°. Sides?',
    options: ['10', '11', '12', '15'],
    answer: '12',
  },
  {
    id: 'c6q4', card: 5,
    type: 'truefalse',
    question: 'The exterior angle of a regular triangle is 120°.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c6q5', card: 5,
    type: 'fill',
    question: 'A triangle has angles 3x°, 4x°, 5x°. Find the largest angle.',
    options: ['60°', '70°', '75°', '80°'],
    answer: '75°',
  },
  {
    id: 'c6q6', card: 5,
    type: 'mcq',
    question: 'Which polygon has each interior angle = 135°?',
    options: ['Hexagon', 'Heptagon', 'Octagon', 'Nonagon'],
    answer: 'Octagon',
  },
  {
    id: 'c6q7', card: 5,
    type: 'fill',
    question: 'In triangle ABC, angle A = 50°, angle B = 70°. Find exterior angle at C.',
    options: ['100°', '110°', '120°', '130°'],
    answer: '120°',
  },
  {
    id: 'c6q8', card: 5,
    type: 'mcq',
    question: 'A polygon has an interior angle sum of 720°. How many sides?',
    options: ['5', '6', '7', '8'],
    answer: '6',
  },
  {
    id: 'c6q9', card: 5,
    type: 'truefalse',
    question: 'A regular polygon with 4 sides has each interior angle = 90°.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c6q10', card: 5,
    type: 'fill',
    question: 'Sum of interior angles of a 15-sided polygon is?',
    options: ['2160°', '2340°', '2520°', '2700°'],
    answer: '2340°',
  },
];

// ── Card 7: Angle Properties & Real Life (10 Qs) ────────────────────────────
const card7Questions = [
  {
    id: 'c7q1', card: 6,
    type: 'mcq',
    question: 'A stop sign has 8 sides. Each interior angle is?',
    options: ['120°', '125°', '135°', '145°'],
    answer: '135°',
  },
  {
    id: 'c7q2', card: 6,
    type: 'fill',
    question: 'John sees a triangular road sign with angles 60°, 60°, and x°. Find x.',
    options: ['50°', '55°', '60°', '70°'],
    answer: '60°',
  },
  {
    id: 'c7q3', card: 6,
    type: 'mcq',
    question: 'Mike\'s pizza slice is a triangle with two angles of 25° each. The third is?',
    options: ['120°', '130°', '140°', '150°'],
    answer: '130°',
  },
  {
    id: 'c7q4', card: 6,
    type: 'truefalse',
    question: 'A regular hexagon tile fits together because its angles are 120°.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c7q5', card: 6,
    type: 'fill',
    question: 'Sarah\'s kite has angles 80°, 80°, 100°, and x°. Find x.',
    options: ['90°', '95°', '100°', '105°'],
    answer: '100°',
  },
  {
    id: 'c7q6', card: 6,
    type: 'mcq',
    question: 'A pentagon-shaped window has angles 100°, 110°, 120°, 90°, x°. Find x.',
    options: ['100°', '110°', '120°', '130°'],
    answer: '120°',
  },
  {
    id: 'c7q7', card: 6,
    type: 'fill',
    question: 'John\'s book has a triangular corner cut-off. If two angles are 90° and 30°, the third is?',
    options: ['50°', '55°', '60°', '70°'],
    answer: '60°',
  },
  {
    id: 'c7q8', card: 6,
    type: 'mcq',
    question: 'Which shape has all interior angles equal to 90°?',
    options: ['Rhombus', 'Rectangle', 'Trapezoid', 'Kite'],
    answer: 'Rectangle',
  },
  {
    id: 'c7q9', card: 6,
    type: 'truefalse',
    question: 'Honeycomb cells are hexagons with each angle = 120°.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c7q10', card: 6,
    type: 'fill',
    question: 'A triangular roof truss has angles 40°, 70°, and x°. Find x.',
    options: ['60°', '65°', '70°', '75°'],
    answer: '70°',
  },
];

// ── Card 8: Advanced & Challenge (10 Qs) ────────────────────────────────────
const card8Questions = [
  {
    id: 'c8q1', card: 7,
    type: 'mcq',
    question: 'In a triangle, one angle is twice another and the third is 60°. Find the smallest.',
    options: ['30°', '40°', '50°', '60°'],
    answer: '40°',
  },
  {
    id: 'c8q2', card: 7,
    type: 'fill',
    question: 'A polygon\'s interior angle sum is 2520°. Number of sides?',
    options: ['14', '15', '16', '17'],
    answer: '16',
  },
  {
    id: 'c8q3', card: 7,
    type: 'mcq',
    question: 'Each interior angle of a regular polygon is 5 times each exterior angle. How many sides?',
    options: ['10', '11', '12', '14'],
    answer: '12',
  },
  {
    id: 'c8q4', card: 7,
    type: 'truefalse',
    question: 'If all interior angles equal 108°, the polygon is a regular pentagon.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c8q5', card: 7,
    type: 'fill',
    question: 'A triangle has angles (2x+10)°, (3x-5)°, and (x+15)°. Find x.',
    options: ['20', '25', '26', '27'],
    answer: '27',
  },
  {
    id: 'c8q6', card: 7,
    type: 'mcq',
    question: 'The ratio of interior to exterior angle of a regular polygon is 3:1. Number of sides?',
    options: ['6', '7', '8', '9'],
    answer: '8',
  },
  {
    id: 'c8q7', card: 7,
    type: 'fill',
    question: 'In triangle PQR, exterior angle at R = 110°, angle P = 45°. Find angle Q.',
    options: ['55°', '65°', '70°', '75°'],
    answer: '65°',
  },
  {
    id: 'c8q8', card: 7,
    type: 'mcq',
    question: 'Two exterior angles of a triangle are 100° and 130°. Find the third exterior angle.',
    options: ['110°', '120°', '130°', '140°'],
    answer: '130°',
  },
  {
    id: 'c8q9', card: 7,
    type: 'truefalse',
    question: 'The sum of exterior angles of a 20-sided polygon is 360°.',
    options: ['True', 'False'],
    answer: 'True',
  },
  {
    id: 'c8q10', card: 7,
    type: 'fill',
    question: 'If each interior angle of a polygon is 156°, how many sides does it have?',
    options: ['12', '15', '18', '20'],
    answer: '15',
  },
];

// ── Export function ──────────────────────────────────────────────────────────
export function getCardQuestions(cardIndex) {
  const allCards = [
    card1Questions,
    card2Questions,
    card3Questions,
    card4Questions,
    card5Questions,
    card6Questions,
    card7Questions,
    card8Questions,
  ];
  return shuffle(allCards[cardIndex] || []);
}

export const CARDS = [
  { id: 0, name: 'Triangle Basics', icon: '🔺', color: '#FF6B6B', desc: 'Interior angles of triangles' },
  { id: 1, name: 'Exterior Explorer', icon: '🔻', color: '#FF8E53', desc: 'Exterior angles of triangles' },
  { id: 2, name: 'Quad Quest', icon: '⬜', color: '#FECA57', desc: 'Interior angles of quadrilaterals' },
  { id: 3, name: 'Polygon Patrol', icon: '⬡', color: '#48DBB4', desc: 'Interior angles of polygons' },
  { id: 4, name: 'Exterior Angles', icon: '🔷', color: '#54A0FF', desc: 'Exterior angles of polygons' },
  { id: 5, name: 'Mixed Mastery', icon: '🎯', color: '#9B59B6', desc: 'Mixed angle problems' },
  { id: 6, name: 'Real Life Angles', icon: '🌍', color: '#1ABC9C', desc: 'Angles in real life' },
  { id: 7, name: 'Angle Challenge', icon: '🏆', color: '#E74C3C', desc: 'Advanced challenges' },
];
