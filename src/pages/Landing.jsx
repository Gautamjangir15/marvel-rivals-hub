import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Landing = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [showSkip, setShowSkip] = useState(false);
  const [selectedIntro, setSelectedIntro] = useState(1);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const randomIntro = Math.floor(Math.random() * 3) + 1;
    setSelectedIntro(randomIntro);

    const timer = setTimeout(() => setShowSkip(true), 3000);

    const video = videoRef.current;
    if (video) {
      video.play().catch(err => console.log('Autoplay prevented:', err));
      
      const handleVideoEnd = () => {
        setTimeout(() => {
          navigate('/heroes');
        }, 500);
      };
      
      video.addEventListener('ended', handleVideoEnd);
      return () => {
        video.removeEventListener('ended', handleVideoEnd);
        clearTimeout(timer);
      };
    }
  }, [navigate]);

  const handleSkip = () => {
    navigate('/heroes');
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = !video.muted;
      setIsMuted(video.muted);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 w-full h-full bg-black"
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        muted
        playsInline
        disablePictureInPicture
        controls={false}
      >
        <source 
          src={`/src/assets/intro_videos/intro${selectedIntro}.mp4`} 
          type="video/mp4" 
        />
      </video>

      {/* Sound Toggle Button */}
      <button
        onClick={toggleMute}
        className="absolute bottom-10 left-10 z-10 w-12 h-12 bg-black/60 backdrop-blur-sm rounded-full border border-white/20 hover:border-marvel-gold/50 transition-all duration-300 flex items-center justify-center text-white hover:text-marvel-gold text-xl"
      >
        {isMuted ? '🔇' : '🔊'}
      </button>

      {/* Cool Skip Button - Sharp Edges */}
      <motion.button
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: showSkip ? 1 : 0, x: showSkip ? 0 : 50 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSkip}
        className="absolute bottom-10 right-10 z-10 group"
      >
        <div className="relative">
          {/* Main button with sharp edges */}
          <div className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-800 text-white font-bangers text-xl tracking-wider clip-path-skew">
            SKIP INTRO →
          </div>
          {/* Sharp edge overlay - using clip-path */}
          <div className="absolute inset-0 border-2 border-white/30 clip-path-skew pointer-events-none group-hover:border-marvel-gold/60 transition-all duration-300" />
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-red-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 clip-path-skew" />
        </div>
      </motion.button>

      {/* Brand watermark */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
        <p className="text-white/20 font-bangers text-sm tracking-[0.3em]">
          MARVEL RIVALS
        </p>
      </div>
    </motion.div>
  );
};

export default Landing;