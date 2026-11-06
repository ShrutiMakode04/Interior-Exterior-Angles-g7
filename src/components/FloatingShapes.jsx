export default function FloatingShapes() {
  const items = [
    { label: '∠', x: 5, y: 15, size: 4, delay: 0, dur: 18 },
    { label: '△', x: 20, y: 70, size: 3, delay: 2, dur: 22 },
    { label: '⬡', x: 75, y: 10, size: 3.5, delay: 1, dur: 20 },
    { label: '□', x: 85, y: 60, size: 3, delay: 3, dur: 17 },
    { label: '180°', x: 40, y: 80, size: 2, delay: 1.5, dur: 25 },
    { label: '360°', x: 60, y: 30, size: 1.8, delay: 4, dur: 19 },
    { label: '⬟', x: 15, y: 45, size: 3, delay: 2.5, dur: 23 },
    { label: '⬤', x: 90, y: 85, size: 2.5, delay: 0.5, dur: 21 },
    { label: '△', x: 50, y: 5, size: 2, delay: 3.5, dur: 24 },
    { label: '∠', x: 30, y: 90, size: 3.5, delay: 1, dur: 16 },
  ];

  return (
    <div className="floating-shapes">
      {items.map((item, i) => (
        <span
          key={i}
          className="float-shape"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: `${item.size}rem`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.dur}s`,
          }}
        >
          {item.label}
        </span>
      ))}
    </div>
  );
}
