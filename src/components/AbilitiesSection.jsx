import { motion } from 'framer-motion';
import { getAbilities, getNormalAttack, getTeamUpAbility } from '../utils/heroHelpers';

const AbilityCard = ({ ability, index, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay || 0.1 * index }}
    className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 hover:border-marvel-gold/30 transition-all duration-300 text-center"
  >
    {ability.image && (
      <img
        src={ability.image}
        alt={ability.name}
        className="w-14 h-14 object-contain mx-auto mb-2"
        onError={(e) => {
          e.target.style.display = 'none';
        }}
      />
    )}
    <p className="text-white/80 text-sm md:text-base font-rajdhani font-medium tracking-wider">
      {ability.name}
    </p>
  </motion.div>
);

const AbilitiesSection = ({ hero }) => {
  const normalAttack = getNormalAttack(hero);
  const abilities = getAbilities(hero);
  const teamUp = getTeamUpAbility(hero);

  return (
    <div className="space-y-4">
      {/* ABILITIES Header - No space above */}
      <h2 className="text-3xl md:text-4xl font-bangers text-marvel-gold tracking-wider glow-text text-center">
        ABILITIES
      </h2>

      {/* Normal Attack - INCREASED FONT */}
      {normalAttack && (
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
          <h3 className="text-marvel-gold/60 text-sm md:text-base font-bangers tracking-[0.2em] mb-3">
            NORMAL ATTACK
          </h3>
          <div className="flex items-center gap-4">
            {normalAttack.image && (
              <img
                src={normalAttack.image}
                alt={normalAttack.name}
                className="w-16 h-16 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            )}
            <span className="text-white font-oswald text-xl md:text-2xl tracking-wider">
              {normalAttack.name}
            </span>
          </div>
        </div>
      )}

      {/* All Abilities - INCREASED FONT */}
      {abilities.length > 0 && (
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
          <h3 className="text-marvel-gold/60 text-sm md:text-base font-bangers tracking-[0.2em] mb-4">
            ABILITIES
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {abilities.map((ability, index) => (
              <AbilityCard
                key={index}
                ability={ability}
                index={index}
                delay={0.1 * (index + 1)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Team Up Ability - INCREASED FONT, NO SPACE BELOW */}
      {teamUp && (
        <div className="bg-gradient-to-r from-marvel-gold/10 to-transparent rounded-xl p-5 border border-marvel-gold/30">
          <h3 className="text-marvel-gold text-sm md:text-base font-bangers tracking-[0.2em] mb-3">
            TEAM UP ABILITY
          </h3>
          <div className="flex items-center gap-4">
            {teamUp.image && (
              <img
                src={teamUp.image}
                alt={teamUp.name}
                className="w-16 h-16 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            )}
            <span className="text-white font-oswald text-xl md:text-2xl tracking-wider">
              {teamUp.name}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AbilitiesSection;