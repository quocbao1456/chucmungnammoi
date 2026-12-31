
import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import './FireworkScene.css';

// ==================================
// CẤU HÌNH PHÁO HOA
// ==================================

const TYPES = [
  {
    label: 'Trái tim',
    symbol: '♥',
    color: '#ff6eaf',
    kind: 'heart',
  },
  {
    label: 'Thác vàng',
    symbol: '✧',
    color: '#ffd481',
    kind: 'gold',
  },
  {
    label: 'Vòng sáng',
    symbol: '◎',
    color: '#b5a0ff',
    kind: 'ring',
  },
  {
    label: 'Hoa nở',
    symbol: '✿',
    color: '#ffa4d4',
    kind: 'flower',
  },
  {
    label: 'Tim đôi',
    symbol: '♡',
    color: '#ff87c6',
    kind: 'double',
  },
];

const SHOTS_PER_TOUCH = 3;
const SHOT_INTERVAL = 380;
const MAX_PARTICLES = 2600;
const MAX_ROCKETS = 24;

export default function FireworkScene({ onNext }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    if (!ctx) return;

    let width = 0;
    let height = 0;

    let particles = [];
    let rockets = [];
    let queue = [];
    let targets = [];
    let stars = [];

    let dragging = false;
    let animationId;
    let lastTime = 0;

    const flame = {
      x: 0,
      y: 0,
    };

    // ==================================
    // RESPONSIVE CANVAS
    // ==================================

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;

      // Giới hạn DPR để tránh lag
      const dpr = 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      flame.x = width / 2;
      flame.y = height - 105;

      targets = TYPES.map((type, index) => ({
        ...type,
        x: width * (0.12 + index * 0.19),
        y: height - 205,
        inside: false,
        flash: 0,
      }));

      stars = Array.from({ length: 65 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.1 + 0.3,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    // ==================================
    // TẠO HẠT SÁNG
    // ==================================

    function addParticle(
      x,
      y,
      vx,
      vy,
      color,
      life,
      gravity = 0.04
    ) {
      if (particles.length >= MAX_PARTICLES) return;

      particles.push({
        x,
        y,
        vx,
        vy,
        color,
        life,
        gravity,
        trail: [],
      });
    }

    // ==================================
    // KÍCH HOẠT 3 QUẢ PHÁO HOA
    // ==================================

    function activate(target) {
      target.flash = 1;

      // Tia lửa khi chạm biểu tượng
      for (let i = 0; i < 12; i++) {
        addParticle(
          target.x,
          target.y,
          (Math.random() - 0.5) * 3,
          -Math.random() * 3,
          '#ffd58a',
          25
        );
      }

      const now = performance.now();

      for (let i = 0; i < SHOTS_PER_TOUCH; i++) {
        queue.push({
          time: now + i * SHOT_INTERVAL,

          x: target.x,
          y: target.y,

          tx: width * (0.16 + Math.random() * 0.68),
          ty: height * (0.27 + Math.random() * 0.25),

          kind: target.kind,
          color: target.color,

          age: 0,
        });
      }
    }

    // ==================================
    // KÉO THẢ NGỌN LỬA
    // ==================================

    function getPointer(event) {
      const rect = canvas.getBoundingClientRect();

      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    }

    function handlePointerDown(event) {
      const point = getPointer(event);

      const distance = Math.hypot(
        point.x - flame.x,
        point.y - flame.y
      );

      if (distance < 42) {
        dragging = true;

        canvas.setPointerCapture(event.pointerId);
        canvas.style.cursor = 'grabbing';
      }
    }

    function handlePointerMove(event) {
      if (!dragging) return;

      const point = getPointer(event);

      flame.x = Math.max(
        15,
        Math.min(width - 15, point.x)
      );

      flame.y = Math.max(
        25,
        Math.min(height - 25, point.y)
      );

      targets.forEach((target) => {
        const distance = Math.hypot(
          flame.x - target.x,
          flame.y - target.y
        );

        const hitRadius = Math.min(25, width * 0.07);

        // Chỉ bắn khi ngọn lửa vừa đi vào
        if (distance < hitRadius && !target.inside) {
          activate(target);
          target.inside = true;
        }

        // Ra ngoài thì được phép bắn lại
        if (distance > hitRadius + 8) {
          target.inside = false;
        }
      });
    }

    function handlePointerUp() {
      dragging = false;
      canvas.style.cursor = 'grab';
    }

    canvas.addEventListener(
      'pointerdown',
      handlePointerDown
    );

    canvas.addEventListener(
      'pointermove',
      handlePointerMove
    );

    canvas.addEventListener(
      'pointerup',
      handlePointerUp
    );

    canvas.addEventListener(
      'pointercancel',
      handlePointerUp
    );

    canvas.addEventListener(
      'lostpointercapture',
      handlePointerUp
    );

    // ==================================
    // PHÁO HOA PHÁT NỔ
    // ==================================

    function explode(rocket) {
      const count = width < 600 ? 100 : 150;

      const size = Math.min(
        1,
        width / 450,
        height / 650
      );

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;

        let vx;
        let vy;

        if (
          rocket.kind === 'heart' ||
          rocket.kind === 'double'
        ) {
          const scale =
            rocket.kind === 'double' && i % 2 === 0
              ? 0.57
              : 1;

          vx =
            16 *
            Math.sin(angle) ** 3 *
            0.27 *
            scale;

          vy =
            -(
              13 * Math.cos(angle) -
              5 * Math.cos(2 * angle) -
              2 * Math.cos(3 * angle) -
              Math.cos(4 * angle)
            ) *
            0.27 *
            scale;
        } else {
          let speed;

          if (rocket.kind === 'gold') {
            speed = 1 + Math.random() * 4.8;
          } else if (rocket.kind === 'ring') {
            speed = 4;
          } else {
            speed = 3.1 + 1.5 * Math.cos(angle * 6);
          }

          vx = Math.cos(angle) * speed;
          vy = Math.sin(angle) * speed;
        }

        addParticle(
          rocket.x,
          rocket.y,
          vx * size,
          vy * size,
          i % 9 === 0 ? '#ffffff' : rocket.color,
          100 + Math.random() * 55,
          rocket.kind === 'gold' ? 0.025 : 0.04
        );
      }
    }

    // ==================================
    // VẼ BẦU TRỜI SAO
    // ==================================

    function drawStars(now) {
      stars.forEach((star) => {
        const opacity =
          0.3 + Math.sin(now / 1300 + star.phase) * 0.2;

        ctx.fillStyle =
          `rgba(255,230,255,${opacity})`;

        ctx.beginPath();

        ctx.arc(
          star.x,
          star.y,
          star.radius,
          0,
          Math.PI * 2
        );

        ctx.fill();
      });
    }

    // ==================================
    // VẼ BIỂU TƯỢNG PHÁO HOA
    // ==================================

    function drawTargets(dt) {
      targets.forEach((target) => {
        target.flash = Math.max(
          0,
          target.flash - 0.025 * dt
        );

        const radius = Math.min(19, width * 0.052);

        const glow = ctx.createRadialGradient(
          target.x,
          target.y,
          2,
          target.x,
          target.y,
          30 + target.flash * 15
        );

        glow.addColorStop(0, `${target.color}88`);
        glow.addColorStop(1, `${target.color}00`);

        ctx.fillStyle = glow;

        ctx.fillRect(
          target.x - 45,
          target.y - 45,
          90,
          90
        );

        ctx.strokeStyle = target.color;
        ctx.lineWidth = 1 + target.flash * 2;

        ctx.beginPath();

        ctx.arc(
          target.x,
          target.y,
          radius + target.flash * 3,
          0,
          Math.PI * 2
        );

        ctx.stroke();

        ctx.fillStyle = target.color;
        ctx.textAlign = 'center';

        ctx.font = '22px Georgia';

        ctx.fillText(
          target.symbol,
          target.x,
          target.y + 7
        );

        ctx.font = '10px Arial';

        ctx.fillText(
          target.label,
          target.x,
          target.y + 35
        );
      });
    }

    // ==================================
    // VẼ NGỌN LỬA
    // ==================================

    function drawFlame(now) {
      const x = flame.x;
      const y = flame.y;

      const glow = ctx.createRadialGradient(
        x, y, 2,
        x, y, 36
      );

      glow.addColorStop(0, '#ffb64c99');
      glow.addColorStop(1, '#ffb64c00');

      ctx.fillStyle = glow;
      ctx.fillRect(x - 36, y - 36, 72, 72);

      // Lớp lửa bên ngoài
      ctx.fillStyle = '#ff9b32';

      ctx.beginPath();

      ctx.moveTo(
        x,
        y - 25 + Math.sin(now / 80) * 2
      );

      ctx.bezierCurveTo(
        x + 3, y - 8,
        x + 17, y - 3,
        x + 16, y + 9
      );

      ctx.bezierCurveTo(
        x + 15, y + 29,
        x - 16, y + 29,
        x - 16, y + 9
      );

      ctx.bezierCurveTo(
        x - 16, y - 6,
        x - 3, y - 9,
        x, y - 25
      );

      ctx.fill();

      // Lõi lửa
      ctx.fillStyle = '#fff2a5';

      ctx.beginPath();
      ctx.moveTo(x, y - 7);

      ctx.quadraticCurveTo(
        x + 17, y + 23,
        x, y + 21
      );

      ctx.quadraticCurveTo(
        x - 17, y + 23,
        x, y - 7
      );

      ctx.fill();
    }

    // ==================================
    // VÒNG LẶP ANIMATION
    // ==================================

    function animate(now) {
      const dt = Math.min(
        (now - (lastTime || now)) / 16.67,
        2
      );

      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      drawStars(now);

      // Đưa các quả pháo vào hàng đợi bắn
      queue = queue.filter((rocket) => {
        if (
          rocket.time > now ||
          rockets.length >= MAX_ROCKETS
        ) {
          return true;
        }

        rockets.push(rocket);
        return false;
      });

      ctx.globalCompositeOperation = 'lighter';

      // Pháo hoa bay lên
      rockets = rockets.filter((rocket) => {
        const oldX = rocket.x;
        const oldY = rocket.y;

        rocket.x +=
          (rocket.tx - rocket.x) * 0.075 * dt;

        rocket.y +=
          (rocket.ty - rocket.y) * 0.075 * dt;

        rocket.age += dt;

        ctx.strokeStyle = '#ffe5a8';
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(oldX, oldY + 10);
        ctx.lineTo(rocket.x, rocket.y);
        ctx.stroke();

        // Vệt sáng phía sau
        addParticle(
          rocket.x,
          rocket.y,
          Math.random() - 0.5,
          1.2,
          '#ffc476',
          28,
          0.03
        );

        if (rocket.age > 44) {
          explode(rocket);
          return false;
        }

        return true;
      });

      // Cập nhật các hạt pháo hoa
      particles = particles.filter((particle) => {
        particle.trail.push([
          particle.x,
          particle.y,
        ]);

        if (particle.trail.length > 7) {
          particle.trail.shift();
        }

        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;

        particle.vx *= Math.pow(0.985, dt);

        particle.vy =
          particle.vy * Math.pow(0.985, dt) +
          particle.gravity * dt;

        particle.life -= dt;

        if (particle.life <= 0) {
          return false;
        }

        ctx.globalAlpha = Math.min(
          1,
          particle.life / 35
        );

        ctx.strokeStyle = particle.color;
        ctx.lineWidth = 1.2;

        ctx.beginPath();

        particle.trail.forEach(([x, y], index) => {
          if (index === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        });

        ctx.lineTo(particle.x, particle.y);
        ctx.stroke();

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          1.3,
          0,
          Math.PI * 2
        );

        ctx.fill();

        return true;
      });

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      drawTargets(dt);
      drawFlame(now);

      animationId = requestAnimationFrame(animate);
    }

    animationId = requestAnimationFrame(animate);

    // ==================================
    // GIẢI PHÓNG TÀI NGUYÊN
    // ==================================

    return () => {
      cancelAnimationFrame(animationId);

      observer.disconnect();

      canvas.removeEventListener(
        'pointerdown',
        handlePointerDown
      );

      canvas.removeEventListener(
        'pointermove',
        handlePointerMove
      );

      canvas.removeEventListener(
        'pointerup',
        handlePointerUp
      );

      canvas.removeEventListener(
        'pointercancel',
        handlePointerUp
      );

      canvas.removeEventListener(
        'lostpointercapture',
        handlePointerUp
      );

      particles = [];
      rockets = [];
      queue = [];
    };
  }, []);

  return (
    <motion.section
      className="firework-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <canvas
        ref={canvasRef}
        className="firework-canvas"
      />

      <div className="firework-heading">
        <p className="firework-eyebrow">
          LIGHT UP OUR LOVE
        </p>

        <h1>Happy New Year</h1>

        <h2>2027</h2>
      </div>

      <div className="firework-controls">
        <p className="firework-instruction">
          Kéo ngọn lửa chạm vào từng biểu tượng ♡
        </p>

        <motion.button
          type="button"
          className="firework-next-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
        >
          Điều cuối cùng...
          <ArrowRight size={17} />
        </motion.button>
      </div>
    </motion.section>
  );
}
