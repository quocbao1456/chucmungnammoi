
import { motion } from 'motion/react';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';

import FairyLights from './FairyLights';
import PhotoCarousel from './PhotoCarousel';

export default function Memories({ onNext }) {
  return (
    <motion.section
      className="memories-scene"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.8 }}
    >
      {/* Dây đèn trang trí */}
      <FairyLights />

      {/* Ánh sáng nền */}
      <div className="memories-glow glow-pink" />
      <div className="memories-glow glow-purple" />

      {/* Hạt ánh sáng lấp lánh */}
      <div className="memories-sparkles" aria-hidden="true">
        {Array.from({ length: 35 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              animationDelay: `${i * 0.15}s`,
              animationDuration: `${2 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      {/* Nội dung chính */}
      <div className="memories-content">
        <motion.div
          className="memories-badge"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Sparkles size={16} />
          OUR LITTLE MEMORIES
          <Sparkles size={16} />
        </motion.div>

        <motion.h1
          className="memories-title"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          Những ngày bên em
        </motion.h1>

        <motion.p
          className="memories-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          
        </motion.p>

        {/* Vòng xoay 8 ảnh 3D */}
        <motion.div
          className="memories-carousel-wrapper"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <PhotoCarousel />
        </motion.div>

        {/* Lời nhắn */}
        <motion.div
          className="memories-message"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            className="memories-heart"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
          >
            <Heart size={25} fill="#e85d91" />
          </motion.div>

          <p>
            Mong rằng 2027, chúng mình sẽ có thêm
            thật nhiều kỷ niệm đẹp bên nhau.
          </p>
        </motion.div>

        {/* Nút chuyển sang màn hình cuối */}
        <motion.button
          type="button"
          className="love-button memories-next-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
        >
          Pháo hoa nè...
          <ArrowRight size={18} />
        </motion.button>

        <div className="memories-footer">
           WITH LOVE ♡
        </div>
      </div>
    </motion.section>
  );
}
