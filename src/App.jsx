import { useState, useCallback, useEffect } from 'react';
import FloatingShapes from './components/FloatingShapes';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/WonderPhase';
import StoryPhase from './components/StoryPhase';
import SimulatePhase from './components/SimulatePhase';
import PracticePhase from './components/PracticePhase';
import { isAudioMuted, muteTogglePageAudio, stopNarration, playNarration, sfx } from './utils/audio';
import './index.css';

const PHASES = ['intro', 'wonder', 'story', 'simulate', 'practice', 'reflect'];

const JOURNEY_ITEMS = [
  { icon: '🔍', label: 'Wonder' },
  { icon: '📖', label: 'Story' },
  { icon: '🧪', label: 'Simulate' },
  { icon: '🎮', label: 'Practice' },
  { icon: '🪞', label: 'Reflect' },
];

export default function App() {
  const [phase, setPhase] = useState('intro');
  const [muted, setMuted] = useState(isAudioMuted());

  // Toggle mute — pauses/resumes the current page audio
  const handleMuteToggle = useCallback(() => {
    const nowMuted = muteTogglePageAudio();
    setMuted(nowMuted);
  }, []);

  const goHome = useCallback(() => {
    sfx.click();
    stopNarration(true);
    setPhase('intro');
  }, []);

  const goToPhase = useCallback((p) => {
    sfx.click();
    stopNarration(true);
    setPhase(p);
  }, []);

  const phaseIndex = PHASES.indexOf(phase);
  const journeyIndex = phaseIndex - 1;



  return (
    <>
      <div className="app-bg" />
      <FloatingShapes />

      {/* Home button (not on intro) */}
      {phase !== 'intro' && (
        <button className="home-btn" onClick={goHome}>🏠 Home</button>
      )}

      {/* Journey bar (not on intro) */}
      {phase !== 'intro' && (
        <div className="journey-bar">
          {JOURNEY_ITEMS.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
              {i > 0 && (
                <div className={`journey-connector ${journeyIndex >= i ? 'filled' : ''}`} />
              )}
              <div className={`journey-step ${journeyIndex === i ? 'active' : journeyIndex > i ? 'completed' : ''}`}>
                <div className="journey-step-dot">
                  {journeyIndex > i ? '✓' : item.icon}
                </div>
                <span className="journey-step-label">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Audio toggle — mutes/resumes current page voice */}
      <button
        className="audio-toggle-btn"
        onClick={handleMuteToggle}
        title={muted ? 'Unmute — resume voice' : 'Mute voice'}
        aria-label={muted ? 'Unmute' : 'Mute'}
      >
        {muted ? '🔇' : '🔊'}
      </button>

      {/* Main content */}
      <div className="app-container">
        {phase === 'intro' && (
          <IntroScreen onStart={() => goToPhase('wonder')} />
        )}
        {phase === 'wonder' && (
          <WonderPhase onComplete={() => goToPhase('story')} />
        )}
        {phase === 'story' && (
          <StoryPhase onComplete={() => goToPhase('simulate')} />
        )}
        {phase === 'simulate' && (
          <SimulatePhase onComplete={() => goToPhase('practice')} />
        )}
        {phase === 'practice' && (
          <PracticePhase onComplete={() => goToPhase('reflect')} />
        )}
        {phase === 'reflect' && (
          <div style={{ justifyContent: 'center', textAlign: 'center', gap: 28, padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <NarrationOnMount file="reflect_complete" />

            <div style={{ fontSize: '4rem', animation: 'floatBob 3s ease-in-out infinite' }}>🏆</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 6vw, 3.5rem)', fontWeight: 700, color: 'var(--gold)' }}>
              Module Complete!
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', fontWeight: 600, maxWidth: 500 }}>
              Amazing work! You've mastered Interior &amp; Exterior Angles — Grade 7!
            </p>

            {/* Reflect section */}
            <div style={{
              padding: '24px 32px', borderRadius: 'var(--radius-xl)',
              background: 'rgba(255,193,7,0.08)', border: '1.5px solid var(--gold)',
              maxWidth: 460, width: '100%', marginTop: 20
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--gold)', marginBottom: 16 }}>
                🪞 Reflect — What You Learned:
              </div>
              {[
                { icon: '🔺', text: 'Interior angles of any triangle sum to 180°' },
                { icon: '⬡', text: 'Polygon interior angle sum = (n−2) × 180°' },
                { icon: '↗️', text: 'Exterior angle = sum of two remote interior angles' },
                { icon: '🔄', text: 'All exterior angles of any polygon sum to 360°' },
                { icon: '🎯', text: 'Use (n−2)×180° to find any missing angle' },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '8px 0', borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  fontSize: '0.92rem', color: 'var(--text-secondary)', fontWeight: 600, textAlign: 'left'
                }}>
                  <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>

            <button className="btn btn-primary btn-lg" onClick={goHome} style={{ marginTop: 24 }}>
              🏠 Start Again
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// Helper: plays narration once on mount
function NarrationOnMount({ file }) {
  useEffect(() => {
    const t = setTimeout(() => playNarration(file), 800);
    return () => clearTimeout(t);
  }, [file]);
  return null;
}
