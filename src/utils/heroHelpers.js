// Role configuration
export const ROLES = {
  DUELIST: {
    id: 'DUELIST',
    label: 'Duelist',
    color: '#3B82F6',
    bgColor: 'bg-blue-500/20',
    borderColor: 'border-blue-500',
    textColor: 'text-blue-400',
    glowClass: 'glow-blue',
  },
  VANGUARD: {
    id: 'VANGUARD',
    label: 'Vanguard',
    color: '#F97316',
    bgColor: 'bg-orange-500/20',
    borderColor: 'border-orange-500',
    textColor: 'text-orange-400',
    glowClass: 'glow-orange',
  },
  STRATEGIST: {
    id: 'STRATEGIST',
    label: 'Strategist',
    color: '#22C55E',
    bgColor: 'bg-green-500/20',
    borderColor: 'border-green-500',
    textColor: 'text-green-400',
    glowClass: 'glow-green',
  }
};

export const getRoleConfig = (type) => {
  if (!type) return null;
  const upperType = type.toUpperCase();
  return ROLES[upperType] || null;
};

export const getHeroVideoPath = (heroName) => {
  if (!heroName) return '';
  const name = heroName.toLowerCase()
    .replace(/ & /g, '_')
    .replace(/ /g, '_')
    .replace(/-/g, '_');
  return `/src/assets/hero_videos/${name}.mp4`;
};

export const getAbilities = (hero) => {
  const abilities = [];
  for (let i = 1; i <= 9; i++) {
    const nameKey = `Abilities${i}`;
    const imageKey = `Abilities Image${i}`;
    if (hero[nameKey] && hero[nameKey] !== 'null' && hero[nameKey] !== null) {
      abilities.push({
        name: hero[nameKey],
        image: hero[imageKey],
        index: i
      });
    }
  }
  return abilities;
};

export const getNormalAttack = (hero) => {
  if (!hero['Normal Attack']) return null;
  return {
    name: hero['Normal Attack'],
    image: hero['Normal Skill Images']
  };
};

export const getTeamUpAbility = (hero) => {
  if (!hero['Team Up ability']) return null;
  return {
    name: hero['Team Up ability'],
    image: hero['TEAM UP ABILITIES']
  };
};

export const formatHeroName = (name) => {
  if (!name) return '';
  return name
    .toLowerCase()
    .replace(/ & /g, '_and_')
    .replace(/ /g, '_')
    .replace(/-/g, '_');
};

export const truncateText = (text, maxLength = 120) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};