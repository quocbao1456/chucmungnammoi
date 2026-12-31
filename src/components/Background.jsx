
import FloatingHearts from './FloatingHearts';

export default function Background() {
  return (
    <div className="background" aria-hidden="true">
      <FloatingHearts />

      {Array.from({ length: 40 }, (_, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 23) % 100}%`,
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}
