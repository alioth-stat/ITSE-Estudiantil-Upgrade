import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { FileText, Calendar, BarChart3, ClipboardCheck } from 'lucide-react';

const Navigation = () => {
  const navItems = [
    { path: '/boleta', label: 'Mi boleta', icon: FileText },
    { path: '/horario', label: 'Mi horario', icon: Calendar },
    { path: '/historial', label: 'Historial Académico', icon: BarChart3 },
    { path: '/evaluacion', label: 'Evaluación Docentes', icon: ClipboardCheck },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <nav className="bg-itse-blue border-b-4 border-itse-yellow/30">
      <motion.div
        className="max-w-7xl mx-auto px-6 py-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <ul className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {navItems.map(({ path, label, icon: Icon }) => (
            <motion.li key={path} variants={itemVariants}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-white text-itse-blue shadow-lg scale-105'
                      : 'bg-white/90 text-gray-700 hover:bg-white hover:shadow-md hover:scale-105'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm md:text-base">{label}</span>
              </NavLink>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </nav>
  );
};

export default Navigation;
