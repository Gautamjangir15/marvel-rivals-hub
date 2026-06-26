import { motion } from 'framer-motion';

const ROLES = [
  { id: 'ALL', label: 'All Heroes', color: '#c530d0' },
  { id: 'DUELIST', label: '⚔️ Duelist', color: '#3B82F6' },
  { id: 'VANGUARD', label: '🛡️ Vanguard', color: '#F97316' },
  { id: 'STRATEGIST', label: '🧠 Strategist', color: '#22C55E' },
];

const RoleFilter = ({ selectedRole, setSelectedRole }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {ROLES.map((role) => (
        <motion.button
          key={role.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedRole(role.id)}
          className={`px-6 py-2 rounded-full font-oswald tracking-wider text-sm transition-all duration-300 ${
            selectedRole === role.id
              ? `bg-${role.color}-600 text-white shadow-lg shadow-${role.color}-500/30`
              : 'bg-white/10 text-white/70 hover:bg-white/20'
          }`}
          style={{
            backgroundColor: selectedRole === role.id ? role.color : 'rgba(255,255,255,0.1)',
            boxShadow: selectedRole === role.id ? `0 0 30px ${role.color}40` : 'none',
          }}
        >
          {role.label}
        </motion.button>
      ))}
    </div>
  );
};

export default RoleFilter;