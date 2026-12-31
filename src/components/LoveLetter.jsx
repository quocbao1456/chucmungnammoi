
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const paragraphs = [
  `Sau nhiều biến chuyển xảy ra anh không nhắc về nó nữa hãy để nó ở lại năm cũ và đừng xuất hiện nữa mặc dù nó cũng ít nhiều làm mình buồn phiền, tổn thương nhưng may mắn mình đã thấu hiểu, bao dung và vẫn nắm tay nhau bước tiếp.`,

  `2027 anh chúc em bé của anh luôn luôn bình an, vui vẻ, hạnh phúc, được yêu thương nhiều hơn và bớt đi những muộn phiền.`,

  `Cảm ơn sâu vì đã xuất hiện, chờ đợi, cùng anh đi qua những ngày tháng không dễ dàng này và quan trọng hơn là vì chúng ta vẫn ở đây.`,

  `Chúc sâu có một năm thật dịu dàng, nhiều kỷ niệm đẹp và trong đó cũng có nhiều kỷ niệm đẹp bên nhau.`,
];

export default function LoveLetter({ onNext }) {
  const [phase, setPhase] = useState('closed');

  function handleOpen() {
    if (phase !== 'closed') return;

    setPhase('opening');

    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
      colors: [
        '#ff85b3',
        '#ffcce3',
        '#eb79d1',
        '#ffffff',
      ],
      disableForReducedMotion: true,
    });
  }

  return (
    <section className="letter-scene">
      <AnimatePresence mode="wait">

        {phase !== 'reading' && (
          <motion.div
            key="envelope"
            className="envelope-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -30 }}
          >
            <div className="gift-badge">
              <Sparkles size={16} />
              From anh, to Sâu
            </div>

            <h1 className="letter-title">
              Gửi em bé của anh
            </h1>

            <p className="letter-subtitle">
              
            </p>

            <motion.button
              type="button"
              className="envelope-wrapper"
              onClick={handleOpen}
              disabled={phase !== 'closed'}
              aria-label="Mở phong thư tình"
              animate={
                phase === 'closed'
                  ? { y: [0, -10, 0] }
                  : { y: 0 }
              }
              transition={
                phase === 'closed'
                  ? { duration: 3, repeat: Infinity }
                  : { duration: 0.3 }
              }
            >
              <div className="envelope-back" />

              <motion.div
                className="envelope-paper"
                initial={{ y: 0 }}
                animate={{
                  y: phase === 'opening' ? -140 : 0,
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.6,
                  ease: 'easeInOut',
                }}
                onAnimationComplete={() => {
                  if (phase === 'opening') {
                    setPhase('reading');
                  }
                }}
              >
                <Heart
                  size={35}
                  color="#e85d91"
                  fill="#e85d91"
                />

                <span>For my love</span>
                <small>01.01.2027</small>
              </motion.div>

              <div className="envelope-front" />

              <motion.div
                className="envelope-flap"
                animate={{
                  rotateX:
                    phase === 'opening' ? 180 : 0,
                }}
                transition={{
                  duration: 0.6,
                  ease: 'easeInOut',
                }}
                style={{
                  transformOrigin: 'top center',
                }}
              />

              <motion.div
                className="wax-seal"
                animate={{
                  opacity:
                    phase === 'opening' ? 0 : 1,
                  scale:
                    phase === 'opening' ? 0 : 1,
                }}
              >
                <Heart size={26} fill="#ffffff" />
              </motion.div>
            </motion.button>

            <p className="gift-hint">
              Chạm vào trái tim ♡
            </p>
          </motion.div>
        )}

        {phase === 'reading' && (
          <motion.article
            key="letter"
            className="love-letter"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="letter-decoration">♡</div>

            <p className="letter-date">01.01.2027</p>

            <h1>Gửi Sâu</h1>

            <h2>“Em bé của anh”</h2>

            <div className="letter-divider">
              <span />
              <Heart size={16} fill="#e85d91" />
              <span />
            </div>

            <div className="letter-body">
              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.3 + index * 0.6,
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}

              <motion.div
                className="letter-ending"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 1.2,
                  delay: 2.8,
                }}
              >
                

                <Heart
                  size={30}
                  color="#e85d91"
                  fill="#e85d91"
                />
              </motion.div>
            </div>

            <motion.button
              className="love-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNext}
            >
              Continue...
              <ArrowRight size={18} />
            </motion.button>
          </motion.article>
        )}

      </AnimatePresence>
    </section>
  );
}
