import { useState, useEffect } from 'react';
import { playNarration, sfx } from '../utils/audio';

const JOURNEY_PHASES = [
  { icon: '🔍', label: 'Wonder',   desc: 'A brain-teasing mystery!' },
  { icon: '📖', label: 'Story',    desc: 'See angles in action' },
  { icon: '🧪', label: 'Simulate', desc: 'Build angle models' },
  { icon: '🎮', label: 'Practice', desc: 'Gamified challenges' },
];

export default function IntroScreen({ onStart }) {
  const [narrationDone, setNarrationDone] = useState(false);
  const [narrationStarted, setNarrationStarted] = useState(false);

  // First interaction needed to unlock audio context
  const handleStartLearning = () => {
    if (narrationStarted) return;
    setNarrationStarted(true);
    sfx.click();

    // Play welcome narration, show Begin button only after it finishes
    playNarration('welcome_intro').then(() => {
      setNarrationDone(true);
    });
  };

  const handleBeginJourney = () => {
    sfx.click();
    onStart();
  };

  return (
    <div className="intro-screen">
      {/* Badge */}
      <div className="intro-badge">✨ Numbers &amp; Number Sense · Grade 7 Maths</div>

      {/* Mascot */}
      <div className="intro-mascot">📐</div>

      {/* Title */}
      <h1 className="intro-title">
        <span style={{ color: 'var(--teal-light)' }}>Interior</span>{' '}&amp;{' '}
        <span style={{ color: 'var(--gold)' }}>Exterior</span>
        <br />
        <span style={{ color: 'var(--text-primary)' }}>Angles</span>
      </h1>

      {/* Subtitle */}
      <p className="intro-subtitle">
        Discover the hidden mathematics of angles hiding inside and outside every shape around you!
      </p>

      {/* Journey preview */}
      <div className="intro-journey">
        {JOURNEY_PHASES.map((p, i) => (
          <div key={i} className="intro-journey-item">
            <span className="icon">{p.icon}</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.85rem' }}>{p.label}</div>
              <div style={{ fontSize: '0.72rem', opacity: 0.7 }}>{p.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Action area */}
      <div className="intro-actions">
        {!narrationStarted && (
          <button className="btn btn-primary btn-lg" onClick={handleStartLearning}>
            🚀 Start Learning
          </button>
        )}

        {narrationStarted && !narrationDone && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            {/* Animated audio waves */}
            <div className="audio-wave-container">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="audio-bar" style={{ animationDelay: `${i * 0.12}s` }} />
              ))}
            </div>
            <span style={{ color: 'var(--teal-light)', fontWeight: 700, fontSize: '1rem', animation: 'fadeIn 0.5s ease' }}>
              🎙 Alice is speaking...
            </span>
            {/* Allow skip */}
            <button className="btn btn-outline btn-sm" style={{ marginTop: 4, opacity: 0.7 }}
              onClick={() => setNarrationDone(true)}>
              Skip →
            </button>
          </div>
        )}

        {narrationDone && (
          <button
            className="btn btn-primary btn-lg"
            onClick={handleBeginJourney}
            style={{ animation: 'scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}
          >
            🌟 Begin Your Journey
          </button>
        )}
      </div>

      {/* Stats strip */}
      <div style={{
        display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        animation: 'fadeInUp 0.7s ease 0.5s both'
      }}>
        {[
          { icon: '📐', label: '5 Phases' },
          { icon: '🎯', label: '80 Questions' },
          { icon: '⭐', label: '8 Cards' },
          { icon: '🏆', label: 'Earn Stars' },
        ].map((item, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 14px', borderRadius: 'var(--radius-full)',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)'
          }}>
            <span>{item.icon}</span> {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
