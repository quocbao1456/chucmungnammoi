
import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Mail } from 'lucide-react';

import Background from './components/Background';
import GiftBox from './components/GiftBox';
import Fireworks from './components/Fireworks';
import LoveLetter from './components/LoveLetter';
import FinalScene from './components/FinalScene';
import MusicPlayer from './components/MusicPlayer';
import Memories from './components/Memories';
import FireworkScene from './components/FireworkScene';

import './App.css';

export default function App() {
  const [scene, setScene] = useState('gift');
  const musicRef = useRef(null);

  const handleOpenGift = useCallback(() => {
    setScene('welcome');
  }, []);

  function changeScene(nextScene) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setScene(nextScene);
  }

  return (
    <main className="app">

      {/* Tạm ngừng nền 3D khi chơi pháo hoa */}
      {scene !== 'fireworks' && <Background />}

      <MusicPlayer ref={musicRef} />

      <AnimatePresence mode="wait">

        {/* =========================
            MÀN HÌNH 1: HỘP QUÀ 3D
        ========================= */}

        {scene === 'gift' && (
          <motion.section
            key="gift"
            className="gift-scene"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="gift-badge">
              <Sparkles size={16} />
              Hello, Sâu
            </div>

            <h1 className="gift-title">
              For you...
            </h1>

            <GiftBox
              onOpen={handleOpenGift}
              onStart={() => musicRef.current?.play()}
            />

            <motion.p
              className="gift-hint"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              Chạm vào để mở nhé ♡
            </motion.p>

            <p className="gift-footer">
              01.01.2027
            </p>
          </motion.section>
        )}

        {/* =========================
            MÀN HÌNH 2: HAPPY NEW YEAR
        ========================= */}

        {scene === 'welcome' && (
          <motion.section
            key="welcome"
            className="welcome"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 1 }}
          >
            <Fireworks />

            <motion.div
              className="heart-icon"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
              }}
            >
              <Heart size={64} fill="#e85d91" />
            </motion.div>

            <p className="subtitle">
              Dear Sâu...
            </p>

            <h1>Happy New Year</h1>

            <h2 className="year">2027</h2>

            <p className="message">
              Gửi Sâu – em bé của anh
            </p>

            <p className="date">
              01.01.2027
            </p>

            <motion.button
              className="love-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => changeScene('letter')}
            >
              <Mail size={20} />
              Open
            </motion.button>
          </motion.section>
        )}

        {/* =========================
            MÀN HÌNH 3: BỨC THƯ TÌNH
        ========================= */}

        {scene === 'letter' && (
          <LoveLetter
            key="letter"
            onNext={() => changeScene('memories')}
          />
        )}

        {/* =========================
            MÀN HÌNH 4: ALBUM ẢNH 3D
        ========================= */}

        {scene === 'memories' && (
          <Memories
            key="memories"
            onNext={() => changeScene('fireworks')}
          />
        )}

        {/* =========================
            MÀN HÌNH 5: PHÁO HOA TƯƠNG TÁC
        ========================= */}

        {scene === 'fireworks' && (
          <FireworkScene
            key="fireworks"
            onNext={() => changeScene('final')}
          />
        )}

        {/* =========================
            MÀN HÌNH 6: LỜI KẾT
        ========================= */}

        {scene === 'final' && (
          <FinalScene
            key="final"
            onRestart={() => changeScene('gift')}
          />
        )}

      </AnimatePresence>
    </main>
  );
}
