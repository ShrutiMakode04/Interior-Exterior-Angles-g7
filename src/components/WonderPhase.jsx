import { useState, useEffect, useCallback } from 'react';
import { playNarration, stopNarration, sfx } from '../utils/audio';

const WONDER_CONTENT = {
  emoji: '🤔',
  bgEmojis: ['📐', '△', '∠', '⬡', '□'],
  question: `John was hiking and noticed that every building, road sign, and honeycomb had ANGLES everywhere. He wondered — "Do all triangles' angles add up to the same number? And what happens OUTSIDE a shape?"`,
  subtext: `Can you guess what the interior angles of a triangle always add up to?`,
  hint: `Hint: Think of three corners of a triangle...`,
  revealText: `The three interior angles of ANY triangle always add up to exactly 180°! 🤯`,
  funFact: `And guess what? The sum of ALL exterior angles of ANY polygon is always 360°!`,
};

export default function WonderPhase({ onComplete }) {
  const [stage, setStage] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const p = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      emoji: WONDER_CONTENT.bgEmojis[i % WONDER_CONTENT.bgEmojis.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 10,
      size: 1.2 + Math.random() * 1.5,
    }));
    setParticles(p);
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 300);
    const t2 = setTimeout(() => {
      setStage(2);
      // Play wonder narration
      playNarration('wonder_main');
    }, 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleReveal = useCallback(() => {
    setRevealed(true);
    sfx.correct();
    setTimeout(() => setStage(3), 500);
  }, []);

  const handleContinue = useCallback(() => {
    stopNarration();
    sfx.click();
    onComplete();
  }, [onComplete]);

  return (
    <div className="wonder-screen">
      {/* Background particles */}
      {particles.map(p => (
        <span
          key={p.id}
          className="wonder-particle"
          style={{
            left: `${p.x}%`, top: `${p.y}%`,
            '--size': p.size,
            '--dur': `${p.duration}s`,
            '--delay': `${p.delay}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}

      {/* Main Card */}
      <div className="wonder-card" style={{ opacity: stage >= 1 ? 1 : 0, transition: 'opacity 0.6s ease' }}>
        <span className="wonder-emoji">{WONDER_CONTENT.emoji}</span>

        <h2 className="wonder-question" style={{ opacity: stage >= 2 ? 1 : 0 }}>
          {WONDER_CONTENT.question}
        </h2>

        {stage >= 2 && (
          <p className="wonder-subtext">{WONDER_CONTENT.subtext}</p>
        )}

        {/* Angle guessing display */}
        {stage >= 2 && !revealed && (
          <div className="wonder-angle-display">
            {['?°', '+', '?°', '+', '?°', '=', '???'].map((item, i) => (
              <div
                key={i}
                className="wonder-angle-box"
                style={{
                  color: item === '???' ? 'var(--coral)' : item === '+' || item === '=' ? 'var(--text-muted)' : 'var(--gold)',
                  background: item === '+' || item === '=' ? 'transparent' : undefined,
                  border: item === '+' || item === '=' ? 'none' : undefined,
                  fontSize: item === '+' || item === '=' ? '1.5rem' : undefined,
                  animation: i % 2 === 0 ? 'bounce 1.5s ease infinite' : undefined,
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        )}

        {/* Reveal button */}
        {stage >= 2 && !revealed && (
          <div className="wonder-reveal-btn">
            <button className="btn btn-teal btn-lg" onClick={handleReveal}>
              🔍 Reveal the Answer!
            </button>
          </div>
        )}

        {/* Reveal content */}
        {revealed && (
          <div style={{ animation: 'scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1)', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{
              padding: '20px', borderRadius: 'var(--radius-lg)',
              background: 'rgba(0, 201, 167, 0.15)', border: '2px solid var(--teal)',
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
              fontWeight: 700, color: 'var(--teal-light)', lineHeight: 1.5
            }}>
              {WONDER_CONTENT.revealText}
            </div>
            <div style={{
              padding: '16px 20px', borderRadius: 'var(--radius-md)',
              background: 'rgba(255, 193, 7, 0.12)', border: '1.5px solid var(--gold)',
              fontFamily: 'var(--font-display)', fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
              fontWeight: 700, color: 'var(--gold)', lineHeight: 1.5
            }}>
              💡 {WONDER_CONTENT.funFact}
            </div>
          </div>
        )}

        {stage >= 3 && (
          <div style={{ marginTop: 24, animation: 'fadeInUp 0.5s ease' }}>
            <button className="btn btn-primary btn-lg" onClick={handleContinue}>
              📖 Read the Story →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
