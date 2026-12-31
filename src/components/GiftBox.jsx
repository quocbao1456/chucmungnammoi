
import { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  Float,
  RoundedBox,
  Environment,
  ContactShadows,
} from '@react-three/drei';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';

gsap.registerPlugin(useGSAP);

function GiftModel({ opened, onComplete }) {
  const lidRef = useRef();
  const boxRef = useRef();
  const lightRef = useRef();

  useGSAP(() => {
    if (!opened) return;

    const timeline = gsap.timeline({
      onComplete,
    });

    timeline
      .to(boxRef.current.rotation, {
        z: 0.12,
        duration: 0.15,
        yoyo: true,
        repeat: 5,
      })
      .to(
        lidRef.current.position,
        {
          y: 3.2,
          x: 0.7,
          duration: 1.2,
          ease: 'power3.out',
        },
        'open'
      )
      .to(
        lidRef.current.rotation,
        {
          x: -0.8,
          z: 0.6,
          duration: 1.2,
        },
        'open'
      )
      .to(
        lightRef.current,
        {
          intensity: 20,
          duration: 0.7,
        },
        'open'
      )
      .call(() => {
        confetti({
          particleCount: 180,
          spread: 130,
          origin: { y: 0.55 },
          colors: [
            '#ff85b3',
            '#ffcce3',
            '#c8b6ff',
            '#fff8ef',
            '#ffd700',
          ],
        });
      })
      .to(boxRef.current.scale, {
        x: 0.85,
        y: 0.85,
        z: 0.85,
        duration: 0.6,
      });
  }, {
    dependencies: [opened, onComplete],
    revertOnUpdate: true,
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.25}
      floatIntensity={0.6}
      floatingRange={[-0.1, 0.1]}
    >
      <group ref={boxRef} rotation={[0.1, -0.4, 0]}>

        {/* Thân hộp */}
        <RoundedBox
          args={[2, 1.6, 2]}
          radius={0.1}
          smoothness={4}
        >
          <meshStandardMaterial
            color="#e465ba"
            metalness={0.15}
            roughness={0.3}
          />
        </RoundedBox>

        {/* Dây ruy băng dọc */}
        <mesh>
          <boxGeometry args={[0.35, 1.62, 2.02]} />
          <meshStandardMaterial color="#eb75c5" />
        </mesh>

        {/* Dây ruy băng ngang */}
        <mesh>
          <boxGeometry args={[2.02, 1.62, 0.35]} />
          <meshStandardMaterial color="#ef7eb4" />
        </mesh>

        {/* Nắp hộp */}
        <group ref={lidRef} position={[0, 0.95, 0]}>
          <RoundedBox
            args={[2.18, 0.35, 2.18]}
            radius={0.08}
            smoothness={4}
          >
            <meshStandardMaterial
              color="#ea71ac"
              roughness={0.25}
              metalness={0.15}
            />
          </RoundedBox>

          {/* Ruy băng trên nắp */}
          <mesh>
            <boxGeometry args={[0.35, 0.37, 2.2]} />
            <meshStandardMaterial color="#ea69b0" />
          </mesh>

          <mesh>
            <boxGeometry args={[2.2, 0.37, 0.35]} />
            <meshStandardMaterial color="#ea69b0" />
          </mesh>

          {/* Nơ bên trái */}
          <mesh
            position={[-0.38, 0.42, 0]}
            rotation={[0, 0, -0.4]}
            scale={[1, 0.65, 0.65]}
          >
            <torusGeometry args={[0.35, 0.12, 16, 40]} />
            <meshStandardMaterial
              color="#ea69b0"
              roughness={0.3}
            />
          </mesh>

          {/* Nơ bên phải */}
          <mesh
            position={[0.38, 0.42, 0]}
            rotation={[0, 0, 0.4]}
            scale={[1, 0.65, 0.65]}
          >
            <torusGeometry args={[0.35, 0.12, 16, 40]} />
            <meshStandardMaterial
              color="#ea69b0"
              roughness={0.3}
            />
          </mesh>

          {/* Nút thắt ở giữa */}
          <mesh position={[0, 0.35, 0]}>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial color="#fa68bb" />
          </mesh>
        </group>

        {/* Ánh sáng khi mở quà */}
        <pointLight
          ref={lightRef}
          position={[0, 1.1, 0]}
          color="#e97fb4"
          intensity={0}
          distance={8}
        />
      </group>
    </Float>
  );
}

export default function GiftBox({ onOpen, onStart }) {
  const [opened, setOpened] = useState(false);

  return (
    <button
      type="button"
      className="gift-box"
      onClick={() => {
  onStart?.();
  setOpened(true);
}}
      disabled={opened}
      aria-label="Mở hộp quà"
    >
      <Canvas
        camera={{ position: [4, 3, 6], fov: 45 }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.2} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={3}
        />

        <Environment preset="studio" />

        <GiftModel
          opened={opened}
          onComplete={onOpen}
        />

        <ContactShadows
          position={[0, -1.2, 0]}
          opacity={0.3}
          scale={8}
          blur={3}
          far={4}
        />
      </Canvas>
    </button>
  );
}
