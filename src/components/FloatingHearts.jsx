
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { Shape, ExtrudeGeometry } from 'three';

const shape = new Shape();

shape.moveTo(0, 0.35);
shape.bezierCurveTo(-0.6, 1, -1.2, 0.2, 0, -0.8);
shape.bezierCurveTo(1.2, 0.2, 0.6, 1, 0, 0.35);

const geometry = new ExtrudeGeometry(shape, {
  depth: 0.15,
  bevelEnabled: true,
  bevelThickness: 0.12,
  bevelSize: 0.12,
  bevelSegments: 8,
  curveSegments: 24,
});

geometry.center();

function Heart({ position, scale, color, speed }) {
  return (
    <Float
      speed={speed}
      rotationIntensity={1.5}
      floatIntensity={2}
    >
      <mesh
        geometry={geometry}
        position={position}
        scale={scale}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.15}
          roughness={0.25}
        />
      </mesh>
    </Float>
  );
}

export default function FloatingHearts() {
  return (
    <div className="hearts-canvas">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.5} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={3}
        />

        {Array.from({ length: 20 }, (_, i) => (
          <Heart
            key={i}
            position={[
              Math.sin(i * 2.4) * 5,
              Math.cos(i * 1.7) * 4,
              -1 - (i % 5),
            ]}
            scale={0.2 + (i % 5) * 0.08}
            color={
              ['#ff85b3', '#ffb6d9', '#ec248f'][i % 3]
            }
            speed={1 + (i % 4) * 0.3}
          />
        ))}
      </Canvas>
    </div>
  );
}
