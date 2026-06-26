import { motion } from 'framer-motion';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative"
    >
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="SEARCH HERO..."
        className="w-full px-6 py-4 bg-white/5 backdrop-blur-md border-2 border-marvel-gold/30 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-marvel-gold transition-all duration-300 font-oswald tracking-wider text-center"
      />
      <svg
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-marvel-gold/40"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </motion.div>
  );
};

export default SearchBar;