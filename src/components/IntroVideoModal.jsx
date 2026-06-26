import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroVideoModal = ({ isOpen, onClose, videoUrl, heroName }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.play().catch(err => console.log('Playback error:', err));
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-lg"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-5xl mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 text-white hover:text-marvel-gold transition-colors text-2xl z-20"
            >
              ✕
            </button>
            <div className="relative pb-[56.25%] bg-black rounded-lg overflow-hidden shadow-2xl">
              <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                controls
                autoPlay
                playsInline
              >
                <source src={videoUrl} type="video/mp4" />
              </video>
            </div>
            <p className="text-center text-white mt-4 font-bangers text-xl">
              {heroName} - Character Introduction
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroVideoModal;