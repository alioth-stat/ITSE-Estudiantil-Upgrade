import { motion } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import itseLogo from '../../assets/itse-logo.png';

const Header = () => {
  const navigate = useNavigate();

  const navItems = [
    { path: '/boleta', label: 'Mi boleta' },
    { path: '/horario', label: 'Mi horario' },
    { path: '/historial', label: 'Historial Académico' },
    { path: '/evaluacion', label: 'Evaluación Docentes' },
  ];

  return (
    <>
      <div className="relative">
        {/* ITSE Logo in cutout */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          whileHover={{ y: 5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/dashboard')}
          className="absolute left-6 top-2 z-20 cursor-pointer"
          style={{ width: '200px' }}
        >
          <img
            src={itseLogo}
            alt="ITSE Logo"
            className="w-full h-auto drop-shadow-lg"
          />
        </motion.div>

        {/* Header with cutout shape */}
        <motion.header
          className="bg-itse-yellow relative"
          style={{
            clipPath: 'polygon(0 0, 15% 0, 16% 20%, 17% 40%, 18% 60%, 19% 80%, 20% 100%, 100% 100%, 100% 0)',
            paddingLeft: 'calc(200px + 3rem)',
            paddingTop: '1.5rem',
            paddingBottom: '1.5rem',
            paddingRight: '1.5rem'
          }}
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
            {/* Navigation Pills */}
            <motion.nav
              className="flex-1 flex items-center justify-center gap-3"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <ul className="flex flex-wrap items-center justify-center gap-3">
                {navItems.map(({ path, label }) => (
                  <li key={path}>
                    <NavLink
                      to={path}
                      className={({ isActive }) =>
                        `px-5 py-2 rounded-full font-medium text-base transition-all duration-300 ${
                          isActive
                            ? 'bg-white text-gray-900 shadow-md'
                            : 'bg-white text-gray-700 hover:shadow-md'
                        }`
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.nav>

            {/* User Avatar */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <motion.div
                className="w-12 h-12 bg-itse-blue rounded-full flex items-center justify-center shadow-lg cursor-pointer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
          </div>
        </motion.header>
      </div>
    </>
  );
};

export default Header;
