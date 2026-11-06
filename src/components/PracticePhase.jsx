import { useState, useCallback, useEffect } from 'react';
import { getCardQuestions, CARDS } from '../utils/questionBank';
import { sfx as sounds, playNarration, stopNarration } from '../utils/audio';

// ── Stars rating ──────────────────────────────────────────────────────────────
function calcStars(correct, total) {
  const pct = correct / total;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

function StarDisplay({ count, size = 'normal' }) {
  const fontSize = size === 'large' ? '2rem' : '1rem';
  return (
    <div className="stars">
      {[1, 2, 3].map(s => (
        <span key={s} className={`star ${s <= count ? 'lit' : 'dim'}`} style={{ fontSize }}>⭐</span>
      ))}
    </div>
  );
}

// ── Question Renderer ─────────────────────────────────────────────────────────
function QuestionView({ q, onAnswer, qNum, total }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [showNext, setShowNext] = useState(false);

  const handleSelect = useCallback((opt) => {
    if (answered) return;
    setSelected(opt);
    setAnswered(true);
    const isCorrect = opt === q.answer;
    if (isCorrect) {
      sounds.correct();
      // Play voice "Very good!"
      playNarration('correct');
    } else {
      sounds.wrong();
      // Play voice "Incorrect, try again!"
      playNarration('incorrect');
    }
    setTimeout(() => setShowNext(true), 900);
  }, [answered, q.answer]);

  const getOptionClass = (opt) => {
    if (!answered) return '';
    if (opt === q.answer) return 'correct';
    if (opt === selected) return 'wrong';
    return '';
  };

  return (
    <div className="question-card">
      {/* Progress */}
      <div style={{ marginBottom: 16 }}>
        <div className="progress-bar-label" style={{ marginBottom: 6 }}>
          <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>Question {qNum} of {total}</span>
          <span style={{ color: 'var(--gold)', fontWeight: 700 }}>{qNum - 1}/{total} correct</span>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${((qNum - 1) / total) * 100}%` }} />
        </div>
      </div>

      {/* Question text */}
      <p className="question-text">{q.question}</p>

      {/* Options */}
      {q.type === 'truefalse' ? (
        <div className="tf-options">
          {q.options.map(opt => (
            <button key={opt}
              className={`btn tf-btn ${getOptionClass(opt)}`}
              style={{
                background: !answered
                  ? opt === 'True' ? 'rgba(0,201,167,0.1)' : 'rgba(239,83,80,0.1)'
                  : undefined,
                borderColor: !answered
                  ? opt === 'True' ? 'rgba(0,201,167,0.3)' : 'rgba(239,83,80,0.3)'
                  : undefined,
              }}
              onClick={() => handleSelect(opt)}
              disabled={answered}
            >
              {opt === 'True' ? '✅ True' : '❌ False'}
            </button>
          ))}
        </div>
      ) : (
        <div className="options-grid">
          {q.options.map((opt, i) => (
            <button key={i}
              className={`option-btn ${getOptionClass(opt)}`}
              onClick={() => handleSelect(opt)}
              disabled={answered}
            >
              <span style={{ opacity: 0.6, marginRight: 6, fontSize: '0.85rem' }}>
                {['A', 'B', 'C', 'D'][i]}
              </span>
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* Feedback */}
      {answered && (
        <div className={`feedback-box ${selected === q.answer ? 'correct' : 'wrong'}`} style={{ marginTop: 14 }}>
          {selected === q.answer
            ? '🎉 Very good! That\'s correct!'
            : `💡 Incorrect! The correct answer is: ${q.answer}`}
        </div>
      )}

      {/* Next button */}
      {showNext && (
        <button
          className="btn btn-primary"
          style={{ marginTop: 14, width: '100%', animation: 'fadeInUp 0.4s ease' }}
          onClick={() => onAnswer(selected === q.answer)}
        >
          {qNum < total ? 'Next Question →' : 'Finish Card 🏁'}
        </button>
      )}
    </div>
  );
}

// ── Card Complete Screen ──────────────────────────────────────────────────────
function CardComplete({ cardName, correct, total, onBack }) {
  const stars = calcStars(correct, total);
  const pct = Math.round((correct / total) * 100);

  useEffect(() => {
    sounds.badge();
  }, []);

  return (
    <div className="question-screen">
      <div className="question-card card-complete" style={{ animation: 'scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>
        <div style={{ fontSize: '3.5rem' }}>
          {stars === 3 ? '🏆' : stars === 2 ? '🥈' : stars === 1 ? '🥉' : '💪'}
        </div>
        <h2>{stars >= 2 ? 'Great Job!' : 'Keep Practicing!'}</h2>
        <StarDisplay count={stars} size="large" />
        <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{cardName}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, width: '100%', maxWidth: 300 }}>
          {[
            { label: 'Correct', value: correct, color: 'var(--green)' },
            { label: 'Score', value: `${pct}%`, color: 'var(--gold)' },
          ].map((item, i) => (
            <div key={i} style={{
              padding: '14px', borderRadius: 'var(--radius-md)', textAlign: 'center',
              background: 'rgba(255,255,255,0.05)', border: `1.5px solid ${item.color}40`
            }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: item.color, fontFamily: 'var(--font-display)' }}>{item.value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>{item.label}</div>
            </div>
          ))}
        </div>
        <button className="btn btn-outline" onClick={onBack}>← Back to Cards</button>
      </div>
    </div>
  );
}

// ── MAIN PRACTICE PHASE ───────────────────────────────────────────────────────
export default function PracticePhase({ onComplete }) {
  const [selectedCard, setSelectedCard] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [cardResults, setCardResults] = useState({});
  const [cardComplete, setCardComplete] = useState(false);

  // Play practice intro narration on mount
  useEffect(() => {
    const t = setTimeout(() => playNarration('practice_intro'), 500);
    return () => clearTimeout(t);
  }, []);

  const openCard = useCallback((cardId) => {
    stopNarration();
    sounds.click();
    const qs = getCardQuestions(cardId);
    setQuestions(qs);
    setSelectedCard(cardId);
    setQIndex(0);
    setCorrect(0);
    setCardComplete(false);
  }, []);

  const handleAnswer = useCallback((wasCorrect) => {
    const newCorrect = wasCorrect ? correct + 1 : correct;
    if (qIndex < questions.length - 1) {
      setQIndex(i => i + 1);
      setCorrect(newCorrect);
    } else {
      const stars = calcStars(newCorrect, questions.length);
      setCorrect(newCorrect);
      setCardResults(prev => ({
        ...prev,
        [selectedCard]: { correct: newCorrect, total: questions.length, stars }
      }));
      setCardComplete(true);
    }
  }, [correct, qIndex, questions.length, selectedCard]);

  const backToMap = useCallback(() => {
    sounds.click();
    stopNarration();
    setSelectedCard(null);
    setCardComplete(false);
    // Re-play practice intro briefly
    setTimeout(() => playNarration('practice_intro'), 400);
  }, []);

  const totalStars   = Object.values(cardResults).reduce((s, r) => s + r.stars, 0);
  const totalCorrect = Object.values(cardResults).reduce((s, r) => s + r.correct, 0);
  const allDone = Object.keys(cardResults).length === CARDS.length;

  // ── Map view ─────────────────────────────────────────────────────────────
  if (selectedCard === null) {
    return (
      <div className="practice-screen">
        <div className="practice-header">
          <h2>🎮 Practice Arena</h2>
          <p>Choose a card to begin! Each card has 10 questions.</p>
        </div>

        {Object.keys(cardResults).length > 0 && (
          <div style={{
            display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
            padding: '12px 20px', borderRadius: 'var(--radius-full)',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <span>⭐ {totalStars} Stars</span>
            <span>✅ {totalCorrect} Correct</span>
            <span>📋 {Object.keys(cardResults).length}/{CARDS.length} Cards</span>
          </div>
        )}

        <div className="cards-grid">
          {CARDS.map(card => {
            const result = cardResults[card.id];
            return (
              <div key={card.id}
                className={`practice-card ${result ? 'completed' : ''}`}
                style={{ '--card-color': card.color + '70' }}
                onClick={() => openCard(card.id)}
              >
                <div className="practice-card-icon">{card.icon}</div>
                <div className="practice-card-name" style={{ color: card.color }}>{card.name}</div>
                <div className="practice-card-desc">{card.desc}</div>
                {result ? (
                  <>
                    <div className="practice-card-stars">
                      {[1,2,3].map(s => (
                        <span key={s} style={{ opacity: s <= result.stars ? 1 : 0.3 }}>⭐</span>
                      ))}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--green-light)', fontWeight: 700 }}>
                      {result.correct}/{result.total} correct
                    </div>
                    <div className="practice-card-progress">
                      <div className="practice-card-progress-fill"
                        style={{ width: `${(result.correct / result.total) * 100}%`, background: card.color }} />
                    </div>
                  </>
                ) : (
                  <div style={{
                    fontSize: '0.72rem', padding: '4px 10px', borderRadius: 'var(--radius-full)',
                    background: `${card.color}20`, border: `1px solid ${card.color}50`,
                    color: card.color, fontWeight: 700
                  }}>
                    10 Questions
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {allDone && (
          <div style={{ textAlign: 'center', animation: 'scaleIn 0.5s ease' }}>
            <div style={{
              padding: '20px 28px', borderRadius: 'var(--radius-xl)',
              background: 'rgba(255,193,7,0.1)', border: '1.5px solid var(--gold)', marginBottom: 16
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🏆</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--gold)', fontWeight: 700 }}>
                Module Complete! {totalStars} / 24 Stars Earned!
              </div>
            </div>
            <button className="btn btn-primary btn-lg" onClick={onComplete}>
              🎉 Finish Module!
            </button>
          </div>
        )}
      </div>
    );
  }

  // ── Card complete ────────────────────────────────────────────────────────
  if (cardComplete) {
    return (
      <div className="practice-screen">
        <CardComplete
          cardName={CARDS[selectedCard].name}
          correct={correct}
          total={questions.length}
          onBack={backToMap}
        />
      </div>
    );
  }

  // ── Question screen ──────────────────────────────────────────────────────
  const q = questions[qIndex];
  return (
    <div className="practice-screen">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between', width: '100%', maxWidth: 720 }}>
        <button className="btn btn-outline btn-sm" onClick={backToMap}>← Cards</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>
          <span style={{ fontSize: '1.3rem' }}>{CARDS[selectedCard].icon}</span>
          <span style={{ color: CARDS[selectedCard].color }}>{CARDS[selectedCard].name}</span>
        </div>
        <div style={{
          padding: '6px 12px', borderRadius: 'var(--radius-full)',
          background: 'rgba(76,175,80,0.15)', border: '1px solid rgba(76,175,80,0.3)',
          color: 'var(--green-light)', fontWeight: 700, fontSize: '0.85rem'
        }}>
          ✅ {correct}
        </div>
      </div>

      <div className="question-screen">
        {q && (
          <QuestionView key={q.id} q={q} qNum={qIndex + 1} total={questions.length} onAnswer={handleAnswer} />
        )}
      </div>
    </div>
  );
}
