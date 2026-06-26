import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useMarvelData } from '../hooks/useMarvelData';
import HeroVideo from '../components/HeroVideo';
import AbilitiesSection from '../components/AbilitiesSection';
import { getRoleConfig } from '../utils/heroHelpers';

const HeroProfile = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const { getHeroByName } = useMarvelData();
  const hero = getHeroByName(name);
  const [imageError, setImageError] = useState(false);

  if (!hero) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="text-6xl mb-4">🦸</div>
          <div className="text-marvel-gold text-4xl font-bangers">404</div>
          <div className="text-white/60 mt-2 font-rajdhani">HERO NOT FOUND</div>
          <button
            onClick={() => navigate('/heroes')}
            className="mt-6 px-6 py-2 bg-marvel-gold/20 border border-marvel-gold/50 rounded-lg text-white hover:bg-marvel-gold/30 transition-all duration-300"
          >
            ← Back to Heroes
          </button>
        </div>
      </div>
    );
  }

  const heroName = hero['Hero Name'];
  const heroType = hero['Hero Type'];
  const roleConfig = getRoleConfig(heroType);
  const heroVideo = heroName.toLowerCase()
    .replace(/ & /g, '_')
    .replace(/ /g, '_')
    .replace(/-/g, '_');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen relative"
    >
     
      {/* Background Image */}
<div 
  className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: hero['Hero BG Images'] ? `url(${hero['Hero BG Images']})` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
    // Brightness control here
    filter: 'brightness(0.7)',
  }}
/>

{/* Optional: Opacity overlay - add this below the background div */}
<div 
  className="fixed inset-0 -z-10"
  style={{
    backgroundColor: 'rgba(0, 0, 0, 0.3)', // 0.3 = 30% black overlay
    // Change 0.3 to 0 for transparent, 1 for fully black
  }}
/>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/heroes')}
          className="mb-6 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white/80 hover:text-white transition-all duration-300 font-rajdhani text-base flex items-center gap-2"
        >
          ← BACK TO HEROES
        </button>

        {/* Grid with equal height columns */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Column - Hero Video */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col"
          >
            <div className="relative overflow-hidden flex-1">
              <HeroVideo heroName={heroVideo} />
              
              {/* Hero Logo Overlay */}
              {hero['Hero Logo'] && (
                <div className="absolute top-4 left-4 w-16 h-16 md:w-20 md:h-20 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center border border-marvel-gold/30 p-2">
                  <img
                    src={hero['Hero Logo']}
                    alt={`${heroName} logo`}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}

              {/* Role Badge */}
              {roleConfig && (
                <div className="absolute bottom-4 left-4 px-4 py-2 bg-black/80 backdrop-blur-sm rounded-lg border border-white/10">
                  <span className={`font-bangers text-sm tracking-wider ${roleConfig.textColor}`}>
                    {heroType}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column - Hero Info */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-start space-y-6"
          >
            {/* Name & Title */}
            <div>
              <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bangers tracking-wider ${roleConfig?.glowClass || 'glow-text'}`}>
                {heroName}
              </h1>
              <p className="text-white/60 font-oswald tracking-[0.15em] text-lg md:text-xl mt-1">
                {hero['Hero Real Name'] || 'Identity Unknown'}
              </p>
            </div>

            {/* Info */}
            <div className="space-y-4">
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-5 border border-white/5">
                <h3 className="text-marvel-gold text-base md:text-lg font-bangers tracking-wider mb-2">INFO</h3>
                <p className="text-white/80 font-rajdhani text-base md:text-lg leading-relaxed">
                  {hero['Hero Info'] || 'No information available.'}
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-5 border border-white/5">
                <h3 className="text-marvel-gold text-base md:text-lg font-bangers tracking-wider mb-2">LORE</h3>
                <p className="text-white/70 font-rajdhani text-base md:text-lg leading-relaxed">
                  {hero['Hero Lore'] || 'No lore available.'}
                </p>
              </div>
            </div>

            {/* Team Up Ability */}
            {hero['Team Up ability'] && hero['Team Up ability'] !== 'null' && (
              <div className="bg-gradient-to-r from-marvel-gold/10 to-transparent rounded-lg p-5 border border-marvel-gold/20">
                <h3 className="text-marvel-gold text-base md:text-lg font-bangers tracking-wider mb-2">TEAM UP ABILITY</h3>
                <div className="flex items-center gap-4">
                  {hero['TEAM UP ABILITIES'] && (
                    <img
                      src={hero['TEAM UP ABILITIES']}
                      alt={hero['Team Up ability']}
                      className="w-12 h-12 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                  <span className="text-white font-oswald text-base md:text-lg tracking-wider">
                    {hero['Team Up ability']}
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Abilities Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <AbilitiesSection hero={hero} />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HeroProfile;