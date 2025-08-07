import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Interests.css';

interface InterestChipProps {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

const InterestChip: React.FC<InterestChipProps> = ({ label, isSelected, onSelect }) => {
  return (
    <motion.div
      className={`interest-chip ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {label}
    </motion.div>
  );
};

export default InterestChip;
