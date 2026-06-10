import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

export default function Logo() {
  return (
    <motion.div
      className="logo-container"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
    >
      <motion.img
        src={logo}
        alt="Mujeres Shift IA"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}
