import { useState, useCallback, useEffect } from 'react';
import { playNarration, stopNarration, sfx } from '../utils/audio';

const STORY_SLIDES = [
  {
    image: '/images/story_intro.png',
    audioFile: 'story_slide_1',
    title: "John's Shape City Discovery",
    text: `John was on an unforgettable field trip through a city bursting with triangular skyscrapers, square plazas, and hexagonal honeycombs. Armed with his notebook, he sketched every shape he could find. And then — it hit him. Every single corner of every single shape had angles hiding both inside and outside! He couldn't believe what he'd been missing all along.`,
    highlight: `"Angles are everywhere — in every corner, every shape around us!" — John`,
    mascotText: 'Angles are all around us! 📐',
    concept: null,
  },
  {
    image: '/images/story_interior.png',
    audioFile: 'story_slide_2',
    title: 'Mike Crawls Inside a Triangle',
    text: `Mike had an idea — he literally crawled INSIDE a giant triangle painted on the school courtyard. With a huge protractor, he measured each corner carefully. Angle A = 60°. Angle B = 70°. Angle C = 50°. He added them up: 60 + 70 + 50 = 180°! Excited, he tried a right triangle, then a tiny triangle, then a huge one. Every single time — 180°. Interior angles are the angles INSIDE the polygon, and for triangles, they always sum to exactly 180°.`,
    highlight: `"Interior angles live INSIDE the shape — and a triangle's always sums to 180°!" — Mike`,
    mascotText: 'Sum of triangle angles = 180°! 🔺',
    concept: { color: 'rgba(84,160,255,0.18)', borderColor: 'rgba(84,160,255,0.4)', textColor: 'rgba(180,210,255,0.95)',
      points: ['• Interior angles are angles inside a polygon at each vertex', '• Sum for any triangle = 180°', '• This works for ALL triangles — big, small, any shape'] },
  },
  {
    image: '/images/story_exterior.png',
    audioFile: 'story_slide_3',
    title: "Sarah Discovers Exterior Angles",
    text: `Sarah stood OUTSIDE a pentagon and extended one of its sides forward into a long straight line. The angle that formed between this extended line and the very next side of the pentagon? That's the exterior angle! She patiently measured all five exterior angles of the pentagon and added them up: 72° + 72° + 72° + 72° + 72° = 360°! She tried a hexagon — still 360°! She tried a triangle — still 360°! It always worked.`,
    highlight: `"Exterior angles form OUTSIDE the polygon — and always sum to 360°!" — Sarah`,
    mascotText: 'Exterior angles sum = 360°! ⬡',
    concept: { color: 'rgba(255,107,107,0.15)', borderColor: 'rgba(255,107,107,0.4)', textColor: 'rgba(255,180,180,0.95)',
      points: ['• Exterior angle = 180° − its adjacent interior angle', '• Exterior angle = sum of two remote interior angles', '• Sum of ALL exterior angles of ANY polygon = 360°'] },
  },
  {
    image: '/images/story_sum.png',
    audioFile: 'story_slide_4',
    title: 'The 180° Theorem — Proved!',
    text: `Back together, John, Mike and Sarah put all their triangles on a giant board. Acute triangles, obtuse triangles, right triangles, scalene triangles, isosceles triangles — they tested every type. And every single time, no matter what, the three angles summed to exactly 180°. They had just proved one of the most fundamental theorems in geometry: the Interior Angle Sum of a Triangle is ALWAYS 180°.`,
    highlight: `"∠A + ∠B + ∠C = 180° for EVERY triangle without exception!" — The Gang`,
    mascotText: 'This is a proven theorem! 🎉',
    concept: null,
  },
  {
    image: '/images/story_polygon.png',
    audioFile: 'story_slide_5',
    title: 'The Master Polygon Formula!',
    text: `John stared at his notebook and noticed a pattern: a triangle (3 sides) sums to 180°, a quadrilateral (4 sides) sums to 360°, a pentagon (5 sides) sums to 540°. Each time you add a side, the angle sum goes up by 180°. He derived the master formula: Sum of Interior Angles = (n − 2) × 180°. A hexagon (6 sides): (6−2) × 180° = 720°! Now they could solve any polygon instantly!`,
    highlight: `"Interior Angle Sum = (n−2) × 180° — the master key for any polygon!" — John`,
    mascotText: 'You are an Angle Master now! 🏆',
    concept: { color: 'rgba(0,201,167,0.15)', borderColor: 'rgba(0,201,167,0.4)', textColor: 'rgba(100,240,210,0.95)',
      points: ['• (n−2) × 180° works for any convex polygon', '• Triangle: (3−2)×180° = 180°', '• Hexagon: (6−2)×180° = 720°', '• Dodecagon (12 sides): (12−2)×180° = 1800°!'] },
  },
];

export default function StoryPhase({ onComplete }) {
  const [slideIndex, setSlideIndex] = useState(0);

  const slide = STORY_SLIDES[slideIndex];
  const total = STORY_SLIDES.length;

  // Play narration when slide changes
  useEffect(() => {
    playNarration(slide.audioFile);
    return () => stopNarration();
  }, [slideIndex, slide.audioFile]);

  const goNext = useCallback(() => {
    sfx.click();
    if (slideIndex < total - 1) {
      setSlideIndex(i => i + 1);
    } else {
      stopNarration();
      onComplete();
    }
  }, [slideIndex, total, onComplete]);

  const goPrev = useCallback(() => {
    sfx.click();
    setSlideIndex(i => Math.max(0, i - 1));
  }, []);

  return (
    <div className="story-screen">
      {/* Header */}
      <div className="story-header">
        <h2>📖 The Angles Adventure</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 4 }}>
          Follow John, Mike &amp; Sarah as they uncover the secrets of angles!
        </p>
      </div>

      {/* Progress dots */}
      <div className="progress-dots">
        {STORY_SLIDES.map((_, i) => (
          <div
            key={i}
            className={`progress-dot ${i === slideIndex ? 'active' : i < slideIndex ? 'completed' : ''}`}
            onClick={() => { sfx.click(); setSlideIndex(i); }}
            style={{ cursor: 'pointer' }}
          />
        ))}
      </div>

      {/* Slide */}
      <div className="story-slide" key={slideIndex}>
        {/* ── Image column ── */}
        <div className="story-image-col">
          <div className="story-image-wrapper">
            <img src={slide.image} alt={slide.title} />
          </div>

          {/* Mascot bubble */}
          <div className="story-mascot-bubble">
            <span style={{ fontSize: '1.6rem' }}>📐</span>
            <span>{slide.mascotText}</span>
          </div>

          {/* Slide counter pill */}
          <div style={{
            marginTop: 10, display: 'flex', justifyContent: 'center',
            gap: 8
          }}>
            {STORY_SLIDES.map((_, i) => (
              <div key={i} style={{
                width: i === slideIndex ? 24 : 8, height: 8,
                borderRadius: 4, transition: 'all 0.3s ease',
                background: i === slideIndex ? 'var(--gold)' : i < slideIndex ? 'var(--teal)' : 'rgba(255,255,255,0.2)',
              }} />
            ))}
          </div>
        </div>

        {/* ── Text column ── */}
        <div className="story-text-col">
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '4px 12px', borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
              fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10
            }}>
              Chapter {slideIndex + 1} of {total}
            </div>
            <h3 className="story-slide-title">{slide.title}</h3>
          </div>

          <p className="story-slide-text">{slide.text}</p>

          <div className="story-highlight">
            💬 {slide.highlight}
          </div>

          {/* Key concept box */}
          {slide.concept && (
            <div style={{
              padding: '16px 18px', borderRadius: 'var(--radius-md)',
              background: slide.concept.color,
              border: `1.5px solid ${slide.concept.borderColor}`,
              fontSize: '0.88rem', fontWeight: 700,
              color: slide.concept.textColor,
              display: 'flex', flexDirection: 'column', gap: 6
            }}>
              <div style={{ fontSize: '0.82rem', opacity: 0.85, fontWeight: 800, marginBottom: 4 }}>🔑 Key Concepts:</div>
              {slide.concept.points.map((p, i) => (
                <div key={i}>{p}</div>
              ))}
            </div>
          )}

          {/* Nav buttons inside text col for better spacing */}
          <div className="story-nav">
            <button
              className="btn btn-outline btn-sm"
              onClick={goPrev}
              disabled={slideIndex === 0}
              style={{ opacity: slideIndex === 0 ? 0.4 : 1 }}
            >
              ← Previous
            </button>
            <button className="btn btn-primary" onClick={goNext}>
              {slideIndex < total - 1 ? 'Next →' : '🧪 Start Simulating!'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
