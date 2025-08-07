import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Toast.css';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
}

const icons = {
  success: '✅',
  error: '❌',
  info: 'ℹ️',
};

const Toast: React.FC<ToastProps> = ({ message, type }) => {
  return (
    <motion.div
      className={`toast ${type}`}
      initial={{ opacity: 0, y: 50, scale: 0.3 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.5 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      layout
    >
      <div className="toast-icon">{icons[type]}</div>
      <p>{message}</p>
    </motion.div>
  );
};

export default Toast;
