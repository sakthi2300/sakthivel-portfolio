import "./ParticleBackground.css";

// Distribute the flakes across the viewport without re-randomizing on render.
const flakes = Array.from({ length: 72 }, (_, i) => {
  const duration = 32 + (i * 13) % 31;
  return {
    left: ((i * 61.8034 + 4) % 100) + "%",
    "--size": 2 + (i * 7) % 4 + "px",
    "--drift": ((i * 31) % 97 - 48) + "px",
    "--alpha": 0.18 + (i % 5) * 0.055,
    animationDuration: duration + "s",
    animationDelay: -duration * ((i * 0.41421 + 0.13) % 1) + "s",
  };
});

export default function ParticleBackground() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((style, index) => <span key={index} style={style} />)}
    </div>
  );
}
