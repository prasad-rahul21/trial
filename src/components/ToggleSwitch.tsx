import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Profile.css'; // Styles will be in Profile.css

interface ToggleSwitchProps {
  isOn: boolean;
  onToggle: () => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ isOn, onToggle }) => {
  return (
    <div className={`switch ${isOn ? 'on' : 'off'}`} onClick={onToggle}>
      <motion.div
        className="handle"
        layout
        transition={{ type: 'spring', stiffness: 700, damping: 30 }}
      />
    </div>
  );
};

export default ToggleSwitch;
