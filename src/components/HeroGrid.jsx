import HeroCard from './HeroCard';

const HeroGrid = ({ heroes }) => {
  if (!heroes || heroes.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🦸</div>
        <p className="text-white/60 text-xl font-rajdhani">No heroes found</p>
        <p className="text-white/40 text-sm mt-2">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
      {heroes.map((hero, index) => (
        <HeroCard key={index} hero={hero} />
      ))}
    </div>
  );
};

export default HeroGrid;