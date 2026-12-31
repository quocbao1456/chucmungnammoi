
import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const photos = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  src: `${import.meta.env.BASE_URL}memories/photo${i + 1}.jpg`,
}));

const RADIUS = 4.2;
const ANGLE_STEP = (Math.PI * 2) / photos.length;

// ==================================
// TỪNG KHUNG ẢNH 3D
// ==================================

function PhotoCard({ photo, index, selected, onSelect }) {
  const cardRef = useRef(null);

  const texture = useTexture(photo.src, (loadedTexture) => {
    loadedTexture.colorSpace = THREE.SRGBColorSpace;
    loadedTexture.needsUpdate = true;
  });

  const angle = index * ANGLE_STEP;

  const imageAspect =
    texture.image.width / texture.image.height;

  const imageWidth = Math.min(1.48, 1.65 * imageAspect);
  const imageHeight = Math.min(1.65, 1.48 / imageAspect);

  useFrame((_, delta) => {
    if (!cardRef.current) return;

    const targetScale = selected ? 1.65 : 1.3;
    const targetRadius = selected ? RADIUS + 0.65 : RADIUS;

    const scale = THREE.MathUtils.damp(
      cardRef.current.scale.x,
      targetScale,
      6,
      delta
    );

    cardRef.current.scale.setScalar(scale);

    cardRef.current.position.x = THREE.MathUtils.damp(
      cardRef.current.position.x,
      Math.sin(angle) * targetRadius,
      6,
      delta
    );

    cardRef.current.position.z = THREE.MathUtils.damp(
      cardRef.current.position.z,
      Math.cos(angle) * targetRadius,
      6,
      delta
    );
  });

  return (
    <group
      ref={cardRef}
      position={[
        Math.sin(angle) * RADIUS,
        0,
        Math.cos(angle) * RADIUS,
      ]}
      rotation={[0, angle, 0]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(index);
      }}
    >
      {/* Khung ảnh Polaroid */}
      <RoundedBox
        args={[1.7, 2.15, 0.08]}
        radius={0.035}
        smoothness={2}
      >
        <meshBasicMaterial color="#fffafa" />
      </RoundedBox>

      {/* Nền phía sau ảnh */}
      <mesh position={[0, 0.12, 0.045]}>
        <planeGeometry args={[1.48, 1.65]} />
        <meshBasicMaterial color="#fce4ef" />
      </mesh>

      {/* Ảnh thật */}
      <mesh position={[0, 0.12, 0.05]}>
        <planeGeometry args={[imageWidth, imageHeight]} />
        <meshBasicMaterial
          map={texture}
          toneMapped={false}
        />
      </mesh>

      {/* Trang trí dưới khung ảnh */}
      <mesh position={[0, -0.88, 0.05]}>
        <circleGeometry args={[0.055, 24]} />
        <meshBasicMaterial color="#e98ab6" />
      </mesh>
    </group>
  );
}

// ==================================
// VÒNG XOAY 3D
// ==================================

function PhotoRing({ updateRotation, selected, onSelect }) {
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (!ringRef.current) return;

    ringRef.current.rotation.y = updateRotation(delta);
  });

  return (
    <group ref={ringRef}>
      {photos.map((photo, index) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          index={index}
          selected={selected === index}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

// ==================================
// COMPONENT CHÍNH
// ==================================

export default function PhotoCarousel() {
  const [selected, setSelected] = useState(null);

  const interaction = useRef({
    dragging: false,
    lastX: 0,
    lastTime: 0,
    rotation: 0,
    velocity: 0,
    distance: 0,
  });

  // Cập nhật chuyển động vòng xoay
  function updateRotation(delta) {
    const state = interaction.current;

    if (!state.dragging) {
      if (selected !== null) {
        const target = -selected * ANGLE_STEP;

        const difference = Math.atan2(
          Math.sin(target - state.rotation),
          Math.cos(target - state.rotation)
        );

        state.rotation +=
          difference * (1 - Math.exp(-5 * delta));

        state.velocity = 0;
      } else {
        // Tự động xoay và tạo quán tính
        state.rotation +=
          (0.12 + state.velocity) * delta;

        state.velocity *= Math.exp(-3 * delta);
      }
    }

    return state.rotation;
  }

  // Bắt đầu kéo hoặc vuốt
  function handlePointerDown(event) {
    const state = interaction.current;

    state.dragging = true;
    state.lastX = event.clientX;
    state.lastTime = performance.now();
    state.velocity = 0;
    state.distance = 0;
  }

  // Di chuyển vòng xoay
  function handlePointerMove(event) {
    const state = interaction.current;

    if (!state.dragging) return;

    const now = performance.now();
    const movement = event.clientX - state.lastX;

    const elapsed = Math.max(
      (now - state.lastTime) / 1000,
      0.016
    );

    state.distance += Math.abs(movement);

    if (state.distance > 6) {
      setSelected(null);

      const rotation = movement * 0.008;

      state.rotation += rotation;

      state.velocity = THREE.MathUtils.clamp(
        rotation / elapsed,
        -5,
        5
      );
    }

    state.lastX = event.clientX;
    state.lastTime = now;
  }

  // Kết thúc thao tác kéo
  function handlePointerUp() {
    const state = interaction.current;

    if (performance.now() - state.lastTime > 100) {
      state.velocity = 0;
    }

    state.dragging = false;
  }

  // Chọn ảnh để phóng to
  function handleSelect(index) {
    if (interaction.current.distance > 6) return;

    setSelected((previous) =>
      previous === index ? null : index
    );
  }

  return (
    <div className="photo-carousel">
      <div
        className="carousel-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <Canvas
          camera={{
            position: [0, 2.5, 13],
            fov: 50,
          }}
          dpr={[1]}
          gl={{
            alpha: true,
            antialias: true,
          }}
        >
          

          <Suspense fallback={null}>
            <PhotoRing
              updateRotation={updateRotation}
              selected={selected}
              onSelect={handleSelect}
            />
          </Suspense>
        </Canvas>
      </div>

      <p className="carousel-hint">
        {selected !== null
          ? 'Chạm lại hoặc vuốt để tiếp tục xoay ♡'
          : '‹ Vuốt để xoay · Chạm để xem ảnh ›'}
      </p>
    </div>
  );
}
