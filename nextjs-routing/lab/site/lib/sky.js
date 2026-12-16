// One constellation, drawn from its stars: the brighter the star, the bigger the dot.
export function Sky({ stars, lines }) {
  return (
    <svg viewBox="0 0 100 100">
      {lines.map(([a, b], i) => (
        <line key={i} x1={stars[a][0]} y1={stars[a][1]} x2={stars[b][0]} y2={stars[b][1]} />
      ))}
      {stars.map(([x, y, bright], i) => (
        <circle key={i} cx={x} cy={y} r={(2.9 - bright * 0.48).toFixed(2)} />
      ))}
    </svg>
  );
}
