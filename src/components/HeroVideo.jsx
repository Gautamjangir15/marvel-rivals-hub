import { useRef, useEffect } from 'react';

const HeroVideo = ({ heroName, fallbackImage }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(err => console.log('Video autoplay error:', err));
    }
  }, [heroName]);
  console.log('HeroVideo component rendered with heroName:', heroName);
  if (!heroName) {
    
    return (
      <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-white/30 text-sm font-rajdhani">No Video</div>
      </div>
    );
  }

  const videoPath = `/src/assets/hero_videos/${heroName}.mp4`;

  return (
    <div className="w-full h-full bg-black overflow-hidden relative">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        onError={(e) => {
          e.target.style.display = 'none';
          const parent = e.target.parentElement;
          const fallback = document.createElement('div');
          fallback.className = 'w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-black';
          
          if (fallbackImage) {
            fallback.innerHTML = `
              <img src="${fallbackImage}" alt="Hero" class="w-full h-full object-cover" />
            `;
          } else {
            fallback.innerHTML = `
              <div class="text-center">
                <div class="text-6xl mb-4">🦸</div>
                <p class="text-white/50 font-rajdhani text-sm">${heroName.replace(/_/g, ' ')}</p>
              </div>
            `;
          }
          parent.appendChild(fallback);
        }}
      >
        <source src={videoPath} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default HeroVideo;