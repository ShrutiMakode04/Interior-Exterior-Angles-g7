import { useState, useCallback, useRef, useEffect } from 'react';
import { sfx as sounds, playNarration, stopNarration } from '../utils/audio';

const toRad = d => (d * Math.PI) / 180;

// ─── Shared: Glowing pill label ────────────────────────────────────────────
function Pill({ children, color = 'var(--teal)' }) {
  return (
    <span style={{
      display: 'inline-block', padding: '4px 12px', borderRadius: 99,
      background: color + '22', border: `1.5px solid ${color}66`,
      color, fontWeight: 800, fontSize: '0.82rem', fontFamily: 'var(--font-display)',
      letterSpacing: 0.3,
    }}>{children}</span>
  );
}

// ─── Shared: Slider row (touch-friendly) ───────────────────────────────────
function SliderRow({ label, value, min = 5, max = 170, onChange, color = '#ffc107', unit = '°' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.88rem', fontWeight: 700 }}>
        <span style={{ color }}>{label}</span>
        <span style={{
          background: color + '22', border: `1px solid ${color}66`, borderRadius: 8,
          padding: '3px 12px', fontFamily: 'var(--font-display)', color,
          minWidth: 58, textAlign: 'center', fontSize: '0.95rem', fontWeight: 800
        }}>{value}{unit}</span>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={e => onChange(+e.target.value)}
        style={{
          width: '100%', accentColor: color,
          height: 8, cursor: 'grab',
          touchAction: 'none',
          WebkitAppearance: 'none',
          borderRadius: 4,
          background: `linear-gradient(to right, ${color} 0%, ${color} ${((value - min)/(max - min))*100}%, rgba(255,255,255,0.15) ${((value - min)/(max - min))*100}%, rgba(255,255,255,0.15) 100%)`,
        }}
      />
    </div>
  );
}

// ─── Shared: Formula chip ───────────────────────────────────────────────────
function FormulaBox({ children, glow = 'var(--teal)' }) {
  return (
    <div style={{
      padding: '14px 18px', borderRadius: 14, textAlign: 'center',
      background: `radial-gradient(ellipse at center, ${glow}18 0%, transparent 80%)`,
      border: `1.5px solid ${glow}55`,
      fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700,
      color: 'white', lineHeight: 1.7,
    }}>{children}</div>
  );
}

// ════════════════════════════════════════════════════════════
// STATION 1 ── Triangle Interior Angles (live SVG)
// ════════════════════════════════════════════════════════════
function Station1({ done, onDone }) {
  const [a, setA] = useState(60);
  const [b, setB] = useState(70);
  const c = 180 - a - b;
  const valid = c > 4;

  // Build a proper triangle using actual angle geometry
  // Fix A at bottom-left, B bottom-right, C at top
  // We place a proper triangle: A at (70,220), B at (330,220), apex at computed position
  const base = 260;
  const Ax = 70, Ay = 230;
  const Bx = Ax + base, By = 230;
  // apex: from A, go angle A; from B, go 180-angle-B
  // using law of sines to find side lengths
  const sinC = Math.sin(toRad(c));
  const sideA = (base * Math.sin(toRad(a))) / (sinC || 0.001); // side opposite A (= CB)
  const Cx = Ax + (base * Math.sin(toRad(b)) * Math.cos(toRad(a))) / (sinC || 0.001);
  const Cy = Ay - Math.abs((base * Math.sin(toRad(b)) * Math.sin(toRad(a))) / (sinC || 0.001));

  const arcR = 22;
  // arc paths at each vertex
  function arcPath(vx, vy, p1x, p1y, p2x, p2y, deg, r = arcR) {
    const a1 = Math.atan2(p1y - vy, p1x - vx);
    const a2 = Math.atan2(p2y - vy, p2x - vx);
    const x1 = vx + r * Math.cos(a1), y1 = vy + r * Math.sin(a1);
    const x2 = vx + r * Math.cos(a2), y2 = vy + r * Math.sin(a2);
    const large = deg > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  }

  return (
    <div className="sim-station-inner">
      <p className="sim-station-hint">🎚 Drag the sliders to reshape the triangle. Watch the angles change — they always sum to <strong>180°!</strong></p>

      {/* Live SVG without container */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center', margin: '10px 0' }}>
        <svg viewBox="0 0 400 280" style={{ width: '100%', maxWidth: 440, overflow: 'visible' }}>
          <defs>
            <filter id="tri-glow">
              <feGaussianBlur stdDeviation="4" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {valid ? (
            <>
              {/* Triangle fill */}
              <polygon
                points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
                fill="rgba(0,201,167,0.12)"
                stroke="var(--teal)" strokeWidth="2.5" strokeLinejoin="round"
                filter="url(#tri-glow)"
              />

              {/* Angle arcs */}
              <path d={arcPath(Ax, Ay, Bx, By, Cx, Cy, a)} fill="none" stroke="#ffc107" strokeWidth="2.5" strokeLinecap="round"/>
              <path d={arcPath(Bx, By, Ax, Ay, Cx, Cy, b)} fill="none" stroke="#ff6b6b" strokeWidth="2.5" strokeLinecap="round"/>
              <path d={arcPath(Cx, Cy, Ax, Ay, Bx, By, c)} fill="none" stroke="#54a0ff" strokeWidth="2.5" strokeLinecap="round"/>

              {/* Angle value labels */}
              <text x={Ax - 14} y={Ay + 18} textAnchor="middle" fill="#ffc107" fontSize="15" fontWeight="800">
                {a}°
              </text>
              <text x={Bx + 14} y={By + 18} textAnchor="middle" fill="#ff6b6b" fontSize="15" fontWeight="800">
                {b}°
              </text>
              <text x={Cx} y={Cy - 14} textAnchor="middle" fill="#54a0ff" fontSize="15" fontWeight="800">
                {c}°
              </text>

              {/* Vertex labels */}
              <text x={Ax - 16} y={Ay - 6} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="12">A</text>
              <text x={Bx + 16} y={By - 6} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="12">B</text>
              <text x={Cx} y={Cy - 30} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="12">C</text>
            </>
          ) : (
            <text x="200" y="140" textAnchor="middle" fill="var(--red)" fontSize="15" fontWeight="700">
              Invalid triangle! c must be &gt; 0°
            </text>
          )}
        </svg>
      </div>

      {/* Sliders */}
      <div className="sim-controls">
        <SliderRow label="∠A (Angle A)" value={a} min={5} max={170} onChange={v => setA(Math.min(v, 170 - b))} color="#ffc107" />
        <SliderRow label="∠B (Angle B)" value={b} min={5} max={170} onChange={v => setB(Math.min(v, 170 - a))} color="#ff6b6b" />
      </div>

      {/* Live equation */}
      <FormulaBox glow={valid ? 'var(--teal)' : 'var(--red)'}>
        <span style={{ color: '#ffc107' }}>{a}°</span>
        {' + '}
        <span style={{ color: '#ff6b6b' }}>{b}°</span>
        {' + '}
        <span style={{ color: '#54a0ff' }}>{valid ? c : '?'}°</span>
        {' = '}
        <span style={{ color: valid ? 'var(--teal-light)' : 'var(--red-light)', fontSize: '1.2rem' }}>
          {valid ? '180° ✅' : 'Invalid ❌'}
        </span>
      </FormulaBox>

      {!done && valid && (
        <button className="btn btn-teal" style={{ marginTop: 4 }}
          onClick={() => { sounds.badge(); onDone(); }}>
          ✅ Got it! Mark Complete
        </button>
      )}
      {done && <Pill color="var(--green)">✅ Station Complete!</Pill>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// STATION 2 ── Exterior Angle Theorem (live SVG)
// ════════════════════════════════════════════════════════════
function Station2({ done, onDone }) {
  const [rA, setRA] = useState(55);
  const [rB, setRB] = useState(65);
  const rC = 180 - rA - rB;    // 3rd interior angle at the "right" vertex
  const ext = rA + rB;         // exterior angle at that same vertex

  // Triangle: A(60,200) B(260,200) C(160,60)
  // Extend side BC to point D(360,200) for exterior angle
  const Ax = 60, Ay = 210;
  const Bx = 260, By = 210;
  const Cx = 160, Cy = 60;
  const Dx = 370, Dy = 210; // extension of AB beyond B

  return (
    <div className="sim-station-inner">
      <p className="sim-station-hint">🎚 Adjust remote interior angles. The <span style={{ color: '#ff8e53' }}>exterior angle</span> (orange) always equals their sum!</p>

      <div className="sim-svg-wrap">
        <svg viewBox="0 0 430 260" style={{ width: '100%', maxWidth: 440 }}>
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 z" fill="rgba(255,255,255,0.4)"/>
            </marker>
          </defs>

          {/* Triangle */}
          <polygon points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
            fill="rgba(84,160,255,0.1)" stroke="#54a0ff" strokeWidth="2.5" strokeLinejoin="round" />

          {/* Extension line */}
          <line x1={Bx} y1={By} x2={Dx} y2={Dy}
            stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" strokeDasharray="7 5" markerEnd="url(#arrow)" />

          {/* Angle arcs */}
          {/* Remote A arc at A */}
          <path d={`M ${Ax+22} ${Ay} A 22 22 0 0 0 ${Ax+16} ${Ay-16}`}
            fill="rgba(255,193,7,0.18)" stroke="#ffc107" strokeWidth="2" strokeLinecap="round"/>
          {/* Remote B arc at C */}
          <path d={`M ${Cx-15} ${Cy+15} A 22 22 0 0 1 ${Cx+18} ${Cy+12}`}
            fill="rgba(76,175,80,0.18)" stroke="#81c784" strokeWidth="2" strokeLinecap="round"/>
          {/* Interior angle arc at B */}
          <path d={`M ${Bx-22} ${By} A 22 22 0 0 0 ${Bx-14} ${By-17}`}
            fill="rgba(239,83,80,0.15)" stroke="#ef5350" strokeWidth="2" strokeLinecap="round"/>
          {/* Exterior angle arc at B (between ext side and next side) */}
          <path d={`M ${Bx+22} ${By} A 28 28 0 0 1 ${Bx+12} ${By-26}`}
            fill="rgba(255,142,83,0.22)" stroke="#ff8e53" strokeWidth="2.5" strokeLinecap="round"/>

          {/* Angle values */}
          <text x={Ax+34} y={Ay-12} fill="#ffc107" fontSize="14" fontWeight="800">{rA}°</text>
          <text x={Cx+2} y={Cy+36} fill="#81c784" fontSize="14" fontWeight="800">{rB}°</text>
          <text x={Bx-36} y={By-20} fill="#ef9a9a" fontSize="13" fontWeight="700">{rC}°</text>
          <text x={Bx+34} y={By-26} fill="#ff8e53" fontSize="15" fontWeight="800">{ext}°</text>

          {/* Labels */}
          <text x={Ax-4} y={Ay+20} fill="rgba(255,255,255,0.55)" fontSize="11" textAnchor="middle">Remote A</text>
          <text x={Cx} y={Cy-8} fill="rgba(255,255,255,0.55)" fontSize="11" textAnchor="middle">Remote B</text>
          <text x={Bx} y={By+20} fill="rgba(255,255,255,0.55)" fontSize="11" textAnchor="middle">Interior</text>
          <text x={Dx-10} y={Dy+20} fill="#ff8e53" fontSize="11" textAnchor="middle" fontWeight="700">Exterior</text>
        </svg>
      </div>

      <div className="sim-controls">
        <SliderRow label="Remote ∠A" value={rA} min={5} max={150} onChange={v => setRA(Math.min(v, 170 - rB))} color="#ffc107" />
        <SliderRow label="Remote ∠B" value={rB} min={5} max={150} onChange={v => setRB(Math.min(v, 170 - rA))} color="#81c784" />
      </div>

      <FormulaBox glow="#ff8e53">
        <span style={{ color: '#ff8e53', fontSize: '1.1rem' }}>Exterior</span>
        {' = '}
        <span style={{ color: '#ffc107' }}>{rA}°</span>
        {' + '}
        <span style={{ color: '#81c784' }}>{rB}°</span>
        {' = '}
        <span style={{ color: '#ff8e53', fontSize: '1.2rem' }}>{ext}°</span>
      </FormulaBox>

      {!done && (
        <button className="btn btn-teal" style={{ marginTop: 4 }}
          onClick={() => { sounds.badge(); onDone(); }}>
          ✅ Got it! Mark Complete
        </button>
      )}
      {done && <Pill color="var(--green)">✅ Station Complete!</Pill>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// STATION 3 ── Polygon Angle Sum Formula (live SVG)
// ════════════════════════════════════════════════════════════
function Station3({ done, onDone }) {
  const [n, setN] = useState(5);
  const sum = (n - 2) * 180;
  const each = (sum / n).toFixed(1);

  const NAMES = ['', '', '', 'Triangle', 'Quadrilateral', 'Pentagon', 'Hexagon', 'Heptagon', 'Octagon', 'Nonagon', 'Decagon', 'Hendecagon', 'Dodecagon'];
  const VCOLORS = ['#FF6B6B','#FF8E53','#FECA57','#48DBB4','#54A0FF','#9B59B6','#1ABC9C','#E74C3C','#3498DB','#E67E22','#2ECC71','#8E44AD'];

  const cx = 200, cy = 130, r = 95;
  const pts = Array.from({ length: n }, (_, i) => {
    const ang = toRad(i * 360 / n - 90);
    return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  });

  // diagonal triangulation lines from vertex 0
  const diagonals = Array.from({ length: n - 3 }, (_, i) => pts[i + 2]);

  return (
    <div className="sim-station-inner">
      <p className="sim-station-hint">🎚 Change the number of sides. See how the formula <strong>(n−2)×180°</strong> gives the interior angle sum!</p>

      <div className="sim-svg-wrap">
        <svg viewBox="0 0 400 270" style={{ width: '100%', maxWidth: 440 }}>
          <defs>
            <filter id="poly-glow">
              <feGaussianBlur stdDeviation="3" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Triangulation diagonals from v[0] */}
          {diagonals.map(([dx, dy], i) => (
            <line key={i} x1={pts[0][0]} y1={pts[0][1]} x2={dx} y2={dy}
              stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="5 4" />
          ))}

          {/* Polygon */}
          <polygon
            points={pts.map(p => p.join(',')).join(' ')}
            fill="rgba(124,92,191,0.15)"
            stroke="var(--purple-light)" strokeWidth="2.5" strokeLinejoin="round"
            filter="url(#poly-glow)"
          />

          {/* Vertex dots + angle labels */}
          {pts.map(([vx, vy], i) => {
            const lx = cx + (r + 26) * Math.cos(toRad(i * 360 / n - 90));
            const ly = cy + (r + 26) * Math.sin(toRad(i * 360 / n - 90));
            return (
              <g key={i}>
                <circle cx={vx} cy={vy} r="5" fill={VCOLORS[i % VCOLORS.length]} opacity="0.9" />
                <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
                  fill={VCOLORS[i % VCOLORS.length]} fontSize="11" fontWeight="800">
                  {each}°
                </text>
              </g>
            );
          })}

          {/* Center label */}
          <text x={cx} y={cy - 8} textAnchor="middle" fill="white" fontSize="15" fontWeight="800">{NAMES[n]}</text>
          <text x={cx} y={cy + 12} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="11">{n} sides</text>
        </svg>
      </div>

      <div className="sim-controls">
        <SliderRow label="Number of sides (n)" value={n} min={3} max={12} onChange={setN} unit="" color="var(--purple-light)" />
      </div>

      <FormulaBox glow="var(--purple-light)">
        Sum = (n−2) × 180° = ({n}−2) × 180° ={' '}
        <span style={{ color: 'var(--gold)', fontSize: '1.2rem' }}>{sum}°</span>
        <br />
        <span style={{ fontSize: '0.85rem', opacity: 0.75 }}>Each interior angle = {sum}° ÷ {n} = {each}°</span>
      </FormulaBox>

      {!done && (
        <button className="btn btn-teal" style={{ marginTop: 4 }}
          onClick={() => { sounds.badge(); onDone(); }}>
          ✅ Got it! Mark Complete
        </button>
      )}
      {done && <Pill color="var(--green)">✅ Station Complete!</Pill>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// STATION 4 ── Exterior Angles Always 360° (animated SVG)
// ════════════════════════════════════════════════════════════
function Station4({ done, onDone }) {
  const [n, setN] = useState(6);
  const each = 360 / n;
  const NAMES = { 3: 'Triangle', 4: 'Square', 5: 'Pentagon', 6: 'Hexagon', 8: 'Octagon', 10: 'Decagon', 12: 'Dodecagon' };
  const name = NAMES[n] || `${n}-gon`;

  const cx = 160, cy = 130, r = 78;
  const extR = 115; // outer arrow radius
  const pts = Array.from({ length: n }, (_, i) => {
    const ang = toRad(i * 360 / n - 90);
    return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  });

  // exterior angle arrow arcs around each vertex
  const EXT_COLORS = ['#FF6B6B','#FF8E53','#FECA57','#48DBB4','#54A0FF','#9B59B6','#FF6B6B','#FF8E53','#FECA57','#48DBB4','#54A0FF','#9B59B6'];

  const circumference = 2 * Math.PI * 58;
  const dashLen = (circumference * (360 / n)) / 360;

  return (
    <div className="sim-station-inner">
      <p className="sim-station-hint">🎚 Change the shape — no matter how many sides, exterior angles always add up to <strong>360°!</strong></p>

      <div className="sim-svg-wrap" style={{ background: 'rgba(6,6,32,0.6)', borderRadius: 16, padding: 8 }}>
        <svg viewBox="0 0 400 280" style={{ width: '100%', maxWidth: 440 }}>
          <defs>
            <marker id="ext-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="rgba(255,255,255,0.6)"/>
            </marker>
          </defs>

          {/* Central polygon */}
          <polygon points={pts.map(p => p.join(',')).join(' ')}
            fill="rgba(84,160,255,0.12)" stroke="#54a0ff" strokeWidth="2" strokeLinejoin="round" />

          {/* Per-vertex exterior angle arcs */}
          {pts.map(([vx, vy], i) => {
            const ang = toRad(i * 360 / n - 90);
            const nextAng = toRad((i + 1) * 360 / n - 90);
            // exterior arc from current side direction to next side direction
            const ax1 = vx + 30 * Math.cos(ang + Math.PI); // incoming direction
            const ay1 = vy + 30 * Math.sin(ang + Math.PI);
            const ax2 = vx + 30 * Math.cos(nextAng);       // outgoing direction
            const ay2 = vy + 30 * Math.sin(nextAng);
            return (
              <g key={i}>
                <circle cx={vx} cy={vy} r="4" fill={EXT_COLORS[i]} />
                {/* small ext arc indicator */}
                <path
                  d={`M ${vx + 18 * Math.cos(ang + Math.PI)} ${vy + 18 * Math.sin(ang + Math.PI)}
                    A 18 18 0 0 1 ${vx + 18 * Math.cos(nextAng)} ${vy + 18 * Math.sin(nextAng)}`}
                  fill={EXT_COLORS[i] + '33'} stroke={EXT_COLORS[i]} strokeWidth="2" strokeLinecap="round"
                />
                <text
                  x={vx + 36 * Math.cos((toRad(i * 360 / n - 90) + toRad((i + 1) * 360 / n - 90)) / 2)}
                  y={vy + 36 * Math.sin((toRad(i * 360 / n - 90) + toRad((i + 1) * 360 / n - 90)) / 2)}
                  textAnchor="middle" dominantBaseline="middle"
                  fill={EXT_COLORS[i]} fontSize="9.5" fontWeight="800">
                  {each.toFixed(0)}°
                </text>
              </g>
            );
          })}

          {/* Big donut circle on the right showing 360° */}
          <g transform="translate(308, 140)">
            <circle cx="0" cy="0" r="58" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" />
            {/* colored arcs for each exterior segment */}
            {Array.from({ length: n }, (_, i) => {
              const startDash = (circumference / n) * i;
              return (
                <circle key={i} cx="0" cy="0" r="58" fill="none"
                  stroke={EXT_COLORS[i]} strokeWidth="14"
                  strokeDasharray={`${circumference / n - 3} ${circumference - circumference / n + 3}`}
                  strokeDashoffset={-(startDash) + circumference * 0.25}
                  strokeLinecap="butt"
                />
              );
            })}
            <text x="0" y="-6" textAnchor="middle" fill="white" fontSize="17" fontWeight="800" fontFamily="Fredoka">360°</text>
            <text x="0" y="12" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10">always!</text>
          </g>

          {/* Labels */}
          <text x={cx} y={cy} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="13" fontWeight="700">{name}</text>
          <text x="308" y="200" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10">Sum of exterior</text>
        </svg>
      </div>

      <div className="sim-controls">
        <SliderRow label="Sides (n)" value={n} min={3} max={12} onChange={setN} unit="" color="var(--teal)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {[
          { label: 'Shape', val: name, c: '#54a0ff' },
          { label: 'Sides', val: n, c: 'var(--purple-light)' },
          { label: 'Each exterior', val: `${each.toFixed(1)}°`, c: 'var(--teal-light)' },
          { label: '360° ÷ n', val: `360÷${n}`, c: 'var(--gold)' },
        ].map((item, i) => (
          <div key={i} style={{
            padding: '10px 14px', borderRadius: 12, textAlign: 'center',
            background: item.c + '15', border: `1.5px solid ${item.c}44`
          }}>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600, marginBottom: 2 }}>{item.label}</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: item.c, fontFamily: 'var(--font-display)' }}>{item.val}</div>
          </div>
        ))}
      </div>

      {!done && (
        <button className="btn btn-teal" style={{ marginTop: 4 }}
          onClick={() => { sounds.badge(); onDone(); }}>
          ✅ Got it! Mark Complete
        </button>
      )}
      {done && <Pill color="var(--green)">✅ Station Complete!</Pill>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// STATION 5 ── Find the Missing Angle (interactive quiz)
// ════════════════════════════════════════════════════════════
const CHALLENGES = [
  { shape: 'Triangle', n: 3, known: [65, 75], icon: '🔺' },
  { shape: 'Quadrilateral', n: 4, known: [90, 85, 95], icon: '⬜' },
  { shape: 'Pentagon', n: 5, known: [100, 110, 120, 90], icon: '⬠' },
  { shape: 'Hexagon', n: 6, known: [110, 130, 120, 115, 105], icon: '⬡' },
];

function Station5({ done, onDone }) {
  const [ci, setCi] = useState(0);
  const [guess, setGuess] = useState('');
  const [result, setResult] = useState(null);
  const [solved, setSolved] = useState(new Set());
  const ch = CHALLENGES[ci];
  const total = (ch.n - 2) * 180;
  const knownSum = ch.known.reduce((s, v) => s + v, 0);
  const missing = total - knownSum;

  const check = () => {
    const g = parseInt(guess, 10);
    if (g === missing) {
      sounds.correct();
      setResult('correct');
      setSolved(p => new Set([...p, ci]));
    } else {
      sounds.wrong();
      setResult('wrong');
    }
  };

  const next = () => {
    setGuess(''); setResult(null);
    setCi(i => (i + 1) % CHALLENGES.length);
  };

  // SVG for the polygon with one unknown
  const svgPts = Array.from({ length: ch.n }, (_, i) => {
    const ang = toRad(i * 360 / ch.n - 90);
    return [120 + 80 * Math.cos(ang), 120 + 80 * Math.sin(ang)];
  });
  const ALL_ANGLES = [...ch.known, missing];
  const ACOLS = ['#ffc107','#ff6b6b','#81c784','#54a0ff','#9b59b6','#48dbb4'];

  return (
    <div className="sim-station-inner">
      <p className="sim-station-hint">🧠 Find the missing angle using the formula <strong>(n−2)×180°</strong>. Type your answer!</p>

      {/* Challenge selector */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        {CHALLENGES.map((c, i) => (
          <button key={i} onClick={() => { setCi(i); setGuess(''); setResult(null); }}
            style={{
              padding: '6px 14px', borderRadius: 99, border: '1.5px solid',
              borderColor: i === ci ? '#ffc107' : 'rgba(255,255,255,0.15)',
              background: i === ci ? 'rgba(255,193,7,0.15)' : 'rgba(255,255,255,0.05)',
              color: solved.has(i) ? 'var(--green-light)' : i === ci ? '#ffc107' : 'rgba(255,255,255,0.6)',
              fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
            }}>
            {c.icon} {c.shape} {solved.has(i) ? '✅' : ''}
          </button>
        ))}
      </div>

      {/* Polygon SVG */}
      <div className="sim-svg-wrap">
        <svg viewBox="0 0 240 240" style={{ width: '100%', maxWidth: 240 }}>
          <polygon points={svgPts.map(p => p.join(',')).join(' ')}
            fill="rgba(255,193,7,0.08)" stroke="#ffc107" strokeWidth="2.5" strokeLinejoin="round" />
          {svgPts.map(([vx, vy], i) => {
            const lx = 120 + 106 * Math.cos(toRad(i * 360 / ch.n - 90));
            const ly = 120 + 106 * Math.sin(toRad(i * 360 / ch.n - 90));
            const isLast = i === ch.known.length;
            return (
              <g key={i}>
                <circle cx={vx} cy={vy} r="5"
                  fill={isLast ? '#ffc107' : ACOLS[i % ACOLS.length]} />
                <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
                  fill={isLast ? '#ffc107' : ACOLS[i % ACOLS.length]}
                  fontSize={isLast ? '13' : '11'} fontWeight="800">
                  {isLast ? '?' : ch.known[i]}°
                </text>
              </g>
            );
          })}
          <text x="120" y="115" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="12" fontWeight="700">{ch.shape}</text>
          <text x="120" y="132" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="10">{ch.n} sides</text>
        </svg>
      </div>

      {/* Hints */}
      <div style={{
        padding: '12px 16px', borderRadius: 12,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
        fontSize: '0.88rem', lineHeight: 1.7, fontWeight: 600, color: 'rgba(255,255,255,0.65)'
      }}>
        <div>📐 Sum for {ch.shape} = ({ch.n}−2) × 180° = <strong style={{ color: 'var(--teal-light)' }}>{total}°</strong></div>
        <div>➕ Known angles sum = <strong style={{ color: '#81c784' }}>{knownSum}°</strong></div>
        <div>❓ Missing = {total}° − {knownSum}° = <strong style={{ color: '#ffc107', filter: result === 'correct' ? 'none' : 'blur(4px)' }}>{missing}°</strong></div>
      </div>

      {/* Input */}
      {result !== 'correct' && (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <input type="number" placeholder="Enter missing angle..."
            value={guess} onChange={e => { setGuess(e.target.value); setResult(null); }}
            onKeyDown={e => e.key === 'Enter' && check()}
            style={{
              flex: 1, padding: '12px 16px', borderRadius: 12,
              background: 'rgba(255,255,255,0.07)',
              border: `1.5px solid ${result === 'wrong' ? 'var(--red)' : 'rgba(255,255,255,0.2)'}`,
              color: 'white', fontSize: '1.1rem', fontFamily: 'var(--font-display)', fontWeight: 700,
              outline: 'none',
            }} />
          <button className="btn btn-primary btn-sm" onClick={check} style={{ minWidth: 90 }}>Check!</button>
        </div>
      )}

      {result === 'wrong' && (
        <div style={{
          padding: '12px 16px', borderRadius: 12, textAlign: 'center',
          background: 'rgba(239,83,80,0.15)', border: '1.5px solid var(--red)',
          color: 'var(--red-light)', fontWeight: 700, animation: 'popIn 0.3s ease'
        }}>
          ❌ Not quite! Think: {total}° − {knownSum}° = ?
        </div>
      )}

      {result === 'correct' && (
        <div style={{ animation: 'scaleIn 0.4s ease', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
          <div style={{
            padding: '14px 20px', borderRadius: 12, textAlign: 'center',
            background: 'rgba(76,175,80,0.18)', border: '1.5px solid var(--green)',
            color: 'var(--green-light)', fontWeight: 700
          }}>
            🎉 Correct! Missing angle = {missing}°
          </div>
          <button className="btn btn-outline btn-sm" onClick={next}>Try Next Shape →</button>
        </div>
      )}

      {!done && solved.size >= 2 && (
        <button className="btn btn-teal" onClick={() => { sounds.badge(); onDone(); }}>
          ✅ Got it! Mark Complete
        </button>
      )}
      {done && <Pill color="var(--green)">✅ Station Complete!</Pill>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// MAIN SIMULATE PHASE — all stations on one scrollable page
// ════════════════════════════════════════════════════════════
const STATION_META = [
  { id: 0, title: 'Triangle Interior Angles', icon: '🔺', color: '#FF6B6B', subtitle: 'A+B+C = 180° always', Comp: Station1 },
  { id: 1, title: 'Exterior Angle Theorem', icon: '↗️', color: '#FF8E53', subtitle: 'Exterior = sum of remote interior angles', Comp: Station2 },
  { id: 2, title: 'Polygon Angle Sum', icon: '⬡', color: '#48DBB4', subtitle: '(n−2) × 180° for any polygon', Comp: Station3 },
  { id: 3, title: 'Exterior Angles = 360°', icon: '🔄', color: '#54A0FF', subtitle: 'Sum of all exterior angles is always 360°', Comp: Station4 },
  { id: 4, title: 'Find the Missing Angle', icon: '🎯', color: '#9B59B6', subtitle: 'Apply the formula to solve problems', Comp: Station5 },
];

export default function SimulatePhase({ onComplete }) {
  const [open, setOpen] = useState(new Set([0])); // first station open by default
  const [done, setDone] = useState(new Set());
  const refs = useRef([]);

  const toggle = (id) => {
    sounds.click();
    setOpen(p => {
      const n = new Set(p);
      if (n.has(id)) {
        n.delete(id);
        stopNarration();
      } else {
        n.add(id);
        playNarration(`sim_station_${id + 1}`);
      }
      return n;
    });
  };

  // Play narration for station 0 on mount
  useEffect(() => {
    const t = setTimeout(() => playNarration('sim_station_1'), 600);
    return () => clearTimeout(t);
  }, []);

  const markDone = (id) => {
    setDone(p => new Set([...p, id]));
    // auto-open next station
    if (id < STATION_META.length - 1) {
      setOpen(p => new Set([...p, id + 1]));
      setTimeout(() => {
        refs.current[id + 1]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  };

  const allDone = done.size === STATION_META.length;

  return (
    <div className="simulate-screen" style={{ paddingBottom: 60 }}>
      {/* Header */}
      <div className="simulate-header" style={{ textAlign: 'center', paddingTop: 4 }}>
        <h2>🧪 Simulation Lab</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Interact with each station — use sliders, drag &amp; explore live angle visualizations!</p>
      </div>

      {/* Overall progress */}
      <div className="progress-bar-container" style={{ maxWidth: 520, width: '100%' }}>
        <div className="progress-bar-label">
          <span style={{ fontWeight: 700 }}>Stations Completed</span>
          <span style={{ color: 'var(--gold)', fontWeight: 800 }}>{done.size} / {STATION_META.length}</span>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${(done.size / STATION_META.length) * 100}%` }} />
        </div>
      </div>

      {/* Station accordion list — all visible, scrollable */}
      <div style={{ width: '100%', maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 14, padding: '0 4px' }}>
        {STATION_META.map(({ id, title, icon, color, subtitle, Comp }, idx) => {
          const isOpen = open.has(id);
          const isDone = done.has(id);
          return (
            <div
              key={id}
              ref={el => refs.current[id] = el}
              style={{
                borderRadius: 20,
                background: 'rgba(14, 10, 60, 0.75)',
                backdropFilter: 'blur(20px)',
                border: `1.5px solid ${isDone ? 'var(--green)' : isOpen ? color + 'aa' : 'rgba(255,255,255,0.08)'}`,
                overflow: 'hidden',
                transition: 'border-color 0.3s ease',
                boxShadow: isOpen ? `0 0 30px ${color}22` : 'none',
              }}
            >
              {/* Station header — always visible, clickable */}
              <button
                onClick={() => toggle(id)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 14,
                  padding: '18px 22px', background: 'none', border: 'none', cursor: 'pointer',
                  textAlign: 'left', color: 'white',
                }}
              >
                {/* Step number */}
                <div style={{
                  width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
                  background: isDone ? 'var(--green)' : isOpen ? color : 'rgba(255,255,255,0.1)',
                  border: `2px solid ${isDone ? 'var(--green)' : color}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: isDone ? '1.1rem' : '1.4rem', fontWeight: 800,
                  transition: 'all 0.3s ease',
                  boxShadow: isDone ? '0 0 14px rgba(76,175,80,0.5)' : isOpen ? `0 0 14px ${color}66` : 'none',
                }}>
                  {isDone ? '✓' : icon}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700,
                    color: isDone ? 'var(--green-light)' : color,
                  }}>
                    Station {idx + 1} — {title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginTop: 2, fontWeight: 600 }}>
                    {subtitle}
                  </div>
                </div>

                {/* Chevron */}
                <div style={{
                  fontSize: '1.2rem', transition: 'transform 0.3s ease',
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  opacity: 0.6,
                }}>▾</div>
              </button>

              {/* Station body — expandable */}
              {isOpen && (
                <div style={{
                  borderTop: `1px solid ${color}33`,
                  padding: '20px 22px 24px',
                  animation: 'fadeInUp 0.35s ease',
                }}>
                  <Comp done={isDone} onDone={() => markDone(id)} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Complete button */}
      {allDone && (
        <div style={{ textAlign: 'center', animation: 'scaleIn 0.5s ease', padding: '0 16px' }}>
          <div style={{
            padding: '20px 28px', borderRadius: 20,
            background: 'rgba(76,175,80,0.15)', border: '1.5px solid var(--green)',
            marginBottom: 18, maxWidth: 480, margin: '0 auto 18px',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: 8 }}>🏆</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--green-light)', fontWeight: 700 }}>
              All 5 stations complete! You're an Angles Expert!
            </div>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => { sounds.click(); onComplete(); }}>
            🎮 Go to Practice Phase →
          </button>
        </div>
      )}

      {/* Skip button for testing */}
      {!allDone && (
        <button className="btn btn-outline btn-sm" style={{ opacity: 0.5 }}
          onClick={() => { sounds.click(); onComplete(); }}>
          Skip to Practice →
        </button>
      )}
    </div>
  );
}
