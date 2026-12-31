
import {
  useRef,
  useState,
  useImperativeHandle,
} from 'react';

import { motion } from 'motion/react';
import { Music2, VolumeX } from 'lucide-react';

export default function MusicPlayer({ ref }) {
  const audioRef = useRef(null);
  const hasStarted = useRef(false);
  const [playing, setPlaying] = useState(false);

  async function playMusic() {
    if (!audioRef.current) return;

    try {
      audioRef.current.volume = 0.7;

      // Bắt đầu phát nhạc từ giây thứ 13
      // Chỉ áp dụng cho lần phát đầu tiên
      if (!hasStarted.current) {
        audioRef.current.currentTime = 13;
      }

      await audioRef.current.play();

      hasStarted.current = true;

    } catch (error) {
      console.warn('Không thể phát nhạc:', error);
    }
  }

  function toggleMusic() {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      playMusic();
    } else {
      audioRef.current.pause();
    }
  }

  useImperativeHandle(ref, () => ({
    play: playMusic,
  }));

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/love.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <motion.button
        type="button"
        className="music-button"
        onClick={toggleMusic}
        whileTap={{ scale: 0.9 }}
        aria-label={playing ? 'Tắt nhạc' : 'Bật nhạc'}
        aria-pressed={playing}
      >
        <motion.div
          animate={{ rotate: playing ? 360 : 0 }}
          transition={{
            duration: playing ? 5 : 0.3,
            repeat: playing ? Infinity : 0,
            ease: 'linear',
          }}
        >
          {playing ? (
            <Music2 size={22} />
          ) : (
            <VolumeX size={22} />
          )}
        </motion.div>
      </motion.button>
    </>
  );
}
