import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import type { IconType } from 'react-icons';

interface LinkCardProps {
  icon: IconType;
  title: string;
  subtitle: string;
  url: string;
  index: number;
}

export default function LinkCard({ icon: Icon, title, subtitle, url, index }: LinkCardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="link-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + index * 0.12, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="link-card-icon">
        <Icon />
      </div>
      <div className="link-card-text">
        <span className="link-card-title">{title}</span>
        <span className="link-card-subtitle">{subtitle}</span>
      </div>
      <div className="link-card-arrow">
        <FiArrowRight />
      </div>
    </motion.a>
  );
}
