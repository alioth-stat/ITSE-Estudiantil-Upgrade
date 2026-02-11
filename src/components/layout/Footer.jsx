import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      className="bg-white border-t border-gray-200 py-6 mt-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm text-itse-blue font-medium">
          Copyright © {new Date().getFullYear()}, Todos los derechos reservados | Desarrollado por ITSE
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
