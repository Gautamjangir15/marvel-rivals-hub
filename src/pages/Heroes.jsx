import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useMarvelData } from '../hooks/useMarvelData';
import HeroGrid from '../components/HeroGrid';
import SearchBar from '../components/SearchBar';
import RoleFilter from '../components/RoleFilter';
import marvelLogo from '../assets/marvel-logo.jpg'; // ← Add this import

const Heroes = () => {
  const { heroes, loading, getHeroesByRole, searchHeroes } = useMarvelData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('ALL');
  const [filteredHeroes, setFilteredHeroes] = useState([]);

  useEffect(() => {
    let result = heroes;
    if (selectedRole !== 'ALL') {
      result = getHeroesByRole(selectedRole);
    }
    if (searchTerm) {
      result = result.filter(hero => 
        hero['Hero Name'] && hero['Hero Name'].toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredHeroes(result);
  }, [heroes, selectedRole, searchTerm]);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="text-marvel-gold text-4xl font-bangers tracking-wider animate-pulse glow-text">
            MARVEL RIVALS
          </div>
          <div className="text-white/60 text-sm font-rajdhani mt-4">
            ASSEMBLING HEROES...
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black"
    >
      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header with Image Logo */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="inline-block relative">
            <div className="absolute inset-0 bg-marvel-gold blur-3xl opacity-20" />
            
            {/* Image Logo - Replace the text */}
            <img 
              src={marvelLogo} 
              alt="MARVEL RIVALS" 
              className="relative w-64 md:w-96 mx-auto glow-text"
              style={{ 
                filter: 'drop-shadow(0 0 30px rgba(251, 191, 36, 0.3))'
              }}
            />
          </div>
          
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto mb-8"
        >
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mb-12"
        >
          <RoleFilter selectedRole={selectedRole} setSelectedRole={setSelectedRole} />
        </motion.div>

        <div className="text-center mb-8">
          <p className="text-white/40 text-sm font-rajdhani tracking-wider">
            {filteredHeroes.length} HEROES READY FOR BATTLE
          </p>
        </div>

        <HeroGrid heroes={filteredHeroes} />
      </div>
    </motion.div>
  );
};

export default Heroes;