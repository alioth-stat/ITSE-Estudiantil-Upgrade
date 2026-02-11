import { motion } from 'framer-motion';

const DecorativeX = ({ size = 'md', color = 'yellow', className = '', delay = 0 }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
  };

  const colors = {
    yellow: 'text-decorative-yellow opacity-60',
    gray: 'text-decorative-gray opacity-40',
    white: 'text-white opacity-30',
  };

  return (
    <motion.svg
      className={`${sizes[size]} ${colors[color]} ${className}`}
      viewBox="0 0 100 100"
      initial={{ opacity: 0, rotate: 0 }}
      animate={{ opacity: [0.3, 0.6, 0.3], rotate: 360 }}
      transition={{
        duration: 20,
        repeat: Infinity,
        delay,
        ease: 'linear',
      }}
    >
      <path
        d="M 20 20 L 80 80 M 80 20 L 20 80"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
    </motion.svg>
  );
};

export default DecorativeX;
