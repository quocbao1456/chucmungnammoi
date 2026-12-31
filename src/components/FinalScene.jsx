
import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

export default function FinalScene({ onRestart }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="final-scene"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1 }}
    >
      {/* Ánh sáng nền */}
      <div className="final-ambient-glow" />

      {/* Hạt sáng lấp lánh */}
      <div className="final-sparkles" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${2 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      <div className="final-content">

        {/* Dòng chữ mở đầu */}
        <motion.p
          className="final-eyebrow"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          A NEW YEAR, STILL US.
        </motion.p>

        {/* Trái tim giả lập 3D */}
        <motion.div
          className="final-heart-stage"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <div className="final-heart-halo" />

          <motion.div
            className="final-heart-model"
            animate={
              reduceMotion
                ? { scale: 1 }
                : {
                    scale: [1, 1.12, 1, 1.07, 1],
                    y: [0, -7, 0],
                  }
            }
            transition={{
              duration: 2.4,
              repeat: reduceMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg
              viewBox="0 0 200 190"
              className="final-heart-svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="finalHeartGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ffc2df" />
                  <stop offset="35%" stopColor="#ff85b3" />
                  <stop offset="70%" stopColor="#e85d91" />
                  <stop offset="100%" stopColor="#b83e78" />
                </linearGradient>

                <radialGradient id="finalHeartShine">
                  <stop
                    offset="0%"
                    stopColor="#ffffff"
                    stopOpacity="0.85"
                  />
                  <stop
                    offset="100%"
                    stopColor="#ffffff"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>

              <path
                d="
                  M100 172
                  C80 153 15 111 15 60
                  C15 12 72 0 100 45
                  C128 0 185 12 185 60
                  C185 111 120 153 100 172
                  Z
                "
                fill="url(#finalHeartGradient)"
              />

              <ellipse
                cx="57"
                cy="45"
                rx="31"
                ry="17"
                transform="rotate(-35 57 45)"
                fill="url(#finalHeartShine)"
              />
            </svg>
          </motion.div>

          {/* Trái tim nhỏ trang trí */}
          <span className="final-mini-heart mini-heart-1">
            ♥
          </span>

          <span className="final-mini-heart mini-heart-2">
            ♥
          </span>

          <span className="final-mini-heart mini-heart-3">
            ♡
          </span>

          <span className="final-mini-heart mini-heart-4">
            ♡
          </span>
        </motion.div>

        {/* Tiêu đề chính */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Chờ anh nhé...
        </motion.h1>

        {/* Lời nhắn cuối cùng */}
        <motion.div
          className="final-message"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1 }}
        >
          <p>Thương em, hôm nay, ngày mai</p>
          <p>và cả những ngày bất thường nhất.</p>
        </motion.div>

        {/* Đường trang trí */}
        <motion.div
          className="final-divider"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <span />
          <span className="final-divider-heart">♡</span>
          <span />
        </motion.div>

        {/* Ngày tháng */}
        <motion.p
          className="final-date"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          01.01.2027
        </motion.p>

        {/* Nút xem lại */}
        <motion.button
          type="button"
          className="love-button final-restart-button"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
        >
          <RotateCcw size={17} />
          Xem lại
        </motion.button>

        {/* Chữ ký cuối */}
        <motion.div
          className="final-message"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1 }}
          
        >
          FOREVER MY SÂU ♡
        </motion.div>

      </div>
    </motion.section>
  );
}
