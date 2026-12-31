
const LIGHT_COUNT = 25;

export default function FairyLights() {
  const lights = Array.from(
    { length: LIGHT_COUNT },
    (_, i) => {
      const x = (i / (LIGHT_COUNT - 1)) * 1000;
      const y = 8 + 140 * Math.sin((x / 500) * Math.PI) ** 2;

      return {
        x,
        y,
        delay: i * 0.15,
        duration: 2 + (i % 4) * 0.4,
      };
    }
  );

  return (
    <div className="fairy-lights" aria-hidden="true">
      <svg
        viewBox="0 0 1000 180"
        preserveAspectRatio="none"
      >
        {/* Dây nối các bóng đèn */}
        <polyline
          points={lights
            .map((light) => `${light.x},${light.y}`)
            .join(' ')}
          fill="none"
          stroke="#b38b9e"
          strokeWidth="1.5"
          opacity="0.6"
        />

        {/* Các bóng đèn phát sáng */}
        {lights.map((light, index) => (
          <g
            key={index}
            className="fairy-bulb"
            style={{
              animationDelay: `${light.delay}s`,
              animationDuration: `${light.duration}s`,
            }}
          >
            <circle
              cx={light.x}
              cy={light.y + 5}
              r="15"
              fill="#ffe5a0"
              opacity="0.3"
              className="fairy-glow"
            />

            <ellipse
              cx={light.x}
              cy={light.y + 5}
              rx="4"
              ry="6"
              fill="#fff7cc"
              className="fairy-light-core"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
