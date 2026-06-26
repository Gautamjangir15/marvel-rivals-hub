import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { getRoleConfig } from '../utils/heroHelpers';

const HeroCard = ({ hero }) => {
  const navigate = useNavigate();
  const heroName = hero['Hero Name'];
  const heroType = hero['Hero Type'];
  const thumbnail = hero['THUMBNAIL IMAGE'];
  const roleConfig = getRoleConfig(heroType);
  const [imgError, setImgError] = useState(false);

  const handleClick = () => {
    navigate(`/hero/${encodeURIComponent(heroName)}`);
  };

  const borderColor = roleConfig?.borderColor || 'border-white/20';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.06,
        transition: { duration: 0.3 }
      }}
      onClick={handleClick}
      className="cursor-pointer group"
    >
      <div className={`relative overflow-hidden rounded-lg bg-gradient-to-b from-gray-900 to-black card-glow transition-all duration-300 border-2 ${borderColor}`}>
        <div className="aspect-[3/4] overflow-hidden bg-gradient-to-br from-black to-gray-900">
          {!imgError && thumbnail ? (
            <img
              src={thumbnail}
              alt={heroName}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-white font-bold text-center p-4 text-lg font-oswald tracking-wider">
                {heroName}
              </span>
            </div>
          )}
        </div>
        
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Bottom content on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-400">
          <h3 className="text-white text-xl font-bangers tracking-wider text-center glow-text">
            {heroName}
          </h3>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className={`text-xs font-rajdhani tracking-wider ${roleConfig?.textColor || 'text-white/60'}`}>
              {heroType || 'Unknown'}
            </span>
          </div>
        </div>

        {/* Role badge - always visible */}
        <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-black/70 backdrop-blur-sm border border-white/10">
          <span className={`text-[10px] font-rajdhani font-bold tracking-wider ${roleConfig?.textColor || 'text-white/60'}`}>
            {heroType?.toUpperCase() || 'HERO'}
          </span>
        </div>

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-marvel-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-marvel-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-marvel-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-marvel-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </motion.div>
  );
};

export default HeroCard;